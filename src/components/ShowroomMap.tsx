import { useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/studioData';
import type { StudioPlaceDetails } from '../hooks/useStudioPlace';

interface ShowroomMapProps {
  place: StudioPlaceDetails | null;
  loading: boolean;
}

// Santacruz East / Vakola center while live Place coordinates resolve
const VAKOLA_CENTER = { lat: 19.0806, lng: 72.8529 };

export function ShowroomMap({ place, loading }: ShowroomMapProps) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const center = place?.location ?? VAKOLA_CENTER;
  const mapsUrl = place?.googleMapsURI ?? BUSINESS_INFO.googleMapsShareUrl;

  if (!apiKey) {
    return (
      <div className="flex h-[320px] w-full flex-col items-center justify-center rounded-sm border border-[#11161F]/12 bg-[#ECEAE4] p-6 text-center">
        <MapPin className="h-8 w-8 text-[#9A6E38] mb-3" />
        <p className="font-display text-2xl font-semibold text-[#11161F]">
          {BUSINESS_INFO.name}
        </p>
        <p className="mt-1.5 text-sm text-[#555E6D] max-w-sm">
          {BUSINESS_INFO.shortLocality}
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#11161F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9A6E38] transition-colors"
        >
          <Navigation className="h-4 w-4" />
          <span>Get Directions</span>
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-sm border border-[#11161F]/12 bg-[#E5E3DD]">
      <GoogleMap
        key={`${center.lat.toFixed(4)}-${center.lng.toFixed(4)}`}
        defaultCenter={center}
        defaultZoom={place?.location ? 17 : 15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={center}
          title={BUSINESS_INFO.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#11161F"
            borderColor="#D2A362"
            glyphColor="#D2A362"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#11161F]">
              <p className="font-semibold text-sm leading-snug">{BUSINESS_INFO.name}</p>
              <p className="mt-1 text-xs text-[#4A5568] leading-relaxed">
                {place?.formattedAddress ?? BUSINESS_INFO.address}
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#9A6E38] hover:underline"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {loading && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#11161F]/80 px-4 py-2 text-xs text-white/90">
          Syncing showroom location on Google Maps…
        </div>
      )}
    </div>
  );
}
