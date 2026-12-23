import { useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { BUSINESS_INFO } from '../data/studioData';

export interface LiveGoogleReview {
  authorName: string;
  authorUri?: string;
  authorPhotoUri?: string;
  rating: number;
  relativePublishTimeDescription: string;
  text: string;
  googleMapsUri?: string;
}

export interface StudioPlaceDetails {
  placeId?: string;
  displayName?: string;
  formattedAddress?: string;
  location?: { lat: number; lng: number };
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  rating?: number;
  userRatingCount?: number;
  weekdayDescriptions: string[];
  openNow?: boolean | null;
  googleMapsURI?: string;
  websiteURI?: string;
  editorialSummary?: string;
  businessStatus?: string;
  reviews: LiveGoogleReview[];
  reviewsUnavailableReason?: 'demo_key' | 'none_returned';
}

interface UseStudioPlaceResult {
  place: StudioPlaceDetails | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

const REQUEST_KEY = 'hariom-santacruz-east-primary';

function isQuotaOrAuthError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  const lower = text.toLowerCase();
  return (
    lower.includes('429') ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota') ||
    lower.includes('over_query_limit') ||
    lower.includes('permission_denied') ||
    lower.includes('request_denied')
  );
}

export function useStudioPlace(): UseStudioPlaceResult {
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<StudioPlaceDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<StudioPlaceDetails | null> } | null>(
    null
  );

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      setLoading(false);
      setError('Google Maps API key is not configured yet.');
      return;
    }

    if (!placesLib) {
      return;
    }

    const activeKey = `${REQUEST_KEY}:${retryCount}`;
    if (lastFetchedKeyRef.current === activeKey) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const runFetch = async (): Promise<StudioPlaceDetails | null> => {
      const { places } = await placesLib.Place.searchByText({
        textQuery: BUSINESS_INFO.googlePlaceSearchQuery,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'nationalPhoneNumber',
          'internationalPhoneNumber',
          'regularOpeningHours',
          'rating',
          'userRatingCount',
          'googleMapsURI',
          'websiteURI',
          'businessStatus',
          'editorialSummary',
        ],
        maxResultCount: 1,
        language: 'en',
        region: 'IN',
      });

      const found = places?.[0];
      if (!found) {
        return null;
      }

      const loc = found.location
        ? {
            lat: typeof found.location.lat === 'function' ? found.location.lat() : Number(found.location.lat),
            lng: typeof found.location.lng === 'function' ? found.location.lng() : Number(found.location.lng),
          }
        : undefined;

      let openNow: boolean | null = null;
      try {
        if (typeof found.isOpen === 'function') {
          const openResult = await found.isOpen();
          openNow = typeof openResult === 'boolean' ? openResult : null;
        }
      } catch {
        openNow = null;
      }

      let reviews: LiveGoogleReview[] = [];
      let reviewsUnavailableReason: 'demo_key' | 'none_returned' | undefined;

      // Request reviews separately because prototyping Maps Demo Keys exclude reviews.
      // Any rejection here will NOT break core address/phone/hours/location data.
      try {
        await found.fetchFields({ fields: ['reviews'] });
        const rawReviews = (found.reviews ?? []) as Array<{
          authorAttribution?: {
            displayName?: string;
            uri?: string;
            photoURI?: string;
          };
          rating?: number;
          relativePublishTimeDescription?: string;
          text?: string;
          googleMapsURI?: string;
        }>;
        if (rawReviews.length > 0) {
          reviews = rawReviews.map((rev) => ({
            authorName: rev.authorAttribution?.displayName ?? 'Google Reviewer',
            authorUri: rev.authorAttribution?.uri ?? undefined,
            authorPhotoUri: rev.authorAttribution?.photoURI ?? undefined,
            rating: typeof rev.rating === 'number' ? rev.rating : 5,
            relativePublishTimeDescription: rev.relativePublishTimeDescription ?? '',
            text: typeof rev.text === 'string' ? rev.text : '',
            googleMapsUri: rev.googleMapsURI ?? undefined,
          }));
        } else {
          reviewsUnavailableReason = 'none_returned';
        }
      } catch {
        reviewsUnavailableReason = 'demo_key';
      }

      return {
        placeId: found.id ?? undefined,
        displayName: found.displayName ?? undefined,
        formattedAddress: found.formattedAddress ?? undefined,
        location: loc,
        nationalPhoneNumber: found.nationalPhoneNumber ?? undefined,
        internationalPhoneNumber: found.internationalPhoneNumber ?? undefined,
        rating: typeof found.rating === 'number' ? found.rating : undefined,
        userRatingCount:
          typeof found.userRatingCount === 'number' ? found.userRatingCount : undefined,
        weekdayDescriptions: found.regularOpeningHours?.weekdayDescriptions ?? [],
        openNow,
        googleMapsURI: found.googleMapsURI ?? undefined,
        websiteURI: found.websiteURI ?? undefined,
        editorialSummary: found.editorialSummary ?? undefined,
        businessStatus: found.businessStatus ? String(found.businessStatus) : undefined,
        reviews,
        reviewsUnavailableReason,
      };
    };

    const existingFlight = inFlightRef.current;
    const promise =
      existingFlight && existingFlight.key === activeKey
        ? existingFlight.promise
        : runFetch();

    if (!existingFlight || existingFlight.key !== activeKey) {
      inFlightRef.current = { key: activeKey, promise };
    }

    promise
      .then((result) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = activeKey;
        if (!result) {
          setPlace(null);
          setError('No matching Google Maps listing found right now.');
        } else {
          setPlace(result);
          setError(null);
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        // Latch failed key to prevent infinite retry loops
        lastFetchedKeyRef.current = activeKey;
        if (isQuotaOrAuthError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to load live Google Maps details right now.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, retryCount]);

  const retry = () => {
    lastFetchedKeyRef.current = null;
    inFlightRef.current = null;
    setRetryCount((c) => c + 1);
  };

  return { place, loading, error, retry };
}
