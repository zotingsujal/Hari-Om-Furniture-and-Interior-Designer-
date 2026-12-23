export const BUSINESS_INFO = {
  name: 'Hariom Furniture & Interior Designer',
  alternateSubtitle: 'Interior Designer & Custom Furniture Maker in Vakola, Santacruz East',
  ownerName: 'Harish Ragaji',
  address:
    'Shop no 2, Bridge, Kaveri Housing Society, Dhobhi Ghat, Demello Compound, Anand Nagar, Vakola, Santacruz East, Mumbai, Maharashtra 400055',
  shortLocality: 'Vakola, Santacruz East, Mumbai 400055',
  phoneDisplay: '097690 81218',
  phoneHref: 'tel:09769081218',
  whatsappDisplay: '+91 97690 81218',
  whatsappNumber: '919769081218',
  whatsappDefaultUrl:
    'https://wa.me/919769081218?text=Hello%20Hariom%20Furniture%20%26%20Interior%20Designer%2C%20I%20would%20like%20to%20discuss%20an%20interior%20or%20furniture%20project.',
  email: 'harishragaji@gmail.com',
  hoursSummary: 'Monday to Saturday, 9:30 am to 9:30 pm',
  googleRating: 5.0,
  googleReviewCount: 16,
  googleMapsShareUrl: 'https://maps.app.goo.gl/5gwXdtBVRdjFRope8',
  googlePlaceSearchQuery:
    'Hariom Furniture & Interior Designer, Shop no 2, Kaveri Housing Society, Dhobhi Ghat, Demello Compound, Anand Nagar, Vakola, Santacruz East, Mumbai, Maharashtra 400055',
  logoPath: '/assets/nextap/logo.png',
  heroImagePath: '/src/assets/images/hero_interior_desktop_1798007059431.jpg',
  heroImageDesktopPath: '/src/assets/images/hero_interior_desktop_1798007059431.jpg',
  heroImageMobilePath: '/src/assets/images/hero_interior_mobile_1798007059060.jpg',
  nextapProfileUrl: 'https://profile.nextapsolutions.com/Hariom-Interior-&-Architect',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  formValue: string;
}

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: 'home-residential-interiors',
    number: '01',
    title: 'Full Home & Residential Interiors',
    shortDesc:
      'Complete interior planning and execution for living rooms, bedrooms, kitchens, and dining spaces designed around comfort, storage, and everyday living.',
    highlights: ['Layout planning', 'Custom woodwork', 'End-to-end execution'],
    imageUrl: '/assets/nextap/service_home_interior.jpg',
    imageAlt: 'Full home residential interior design with warm backlit TV feature wall and wood paneling',
    formValue: 'Full Home & Residential Interiors',
  },
  {
    id: 'modular-kitchens',
    number: '02',
    title: 'Modular Kitchens',
    shortDesc:
      'Customized modular kitchen designs with smart storage solutions, durable finishes, smooth hardware, and efficient use of compact Mumbai kitchen layouts.',
    highlights: ['Smart pull-outs & lofts', 'Moisture-resistant finish', 'Efficient work triangle'],
    imageUrl: '/assets/nextap/service_modular_kitchen.jpg',
    imageAlt: 'Customized modern U-shaped modular kitchen with glossy cabinets and warm under-cabinet lighting',
    formValue: 'Modular Kitchens',
  },
  {
    id: 'bedroom-living-designs',
    number: '03',
    title: 'Bedroom & Living Room Designs',
    shortDesc:
      'Relaxing bedroom retreats and welcoming living areas combining harmonious color palettes, practical lighting, and tailored furniture proportions.',
    highlights: ['Headboard & wall paneling', 'Integrated dressing units', 'Balanced warm lighting'],
    imageUrl: '/assets/nextap/service_bedroom_interior.jpg',
    imageAlt: 'Elegant bedroom interior design with upholstered bed, fluted wood panels, wardrobe, and vanity',
    formValue: 'Bedroom & Living Room Designs',
  },
  {
    id: 'office-commercial-interiors',
    number: '04',
    title: 'Office & Commercial Interiors',
    shortDesc:
      'Modern, organized workspaces crafted to support productivity, client comfort, and a clean professional identity for offices and studios.',
    highlights: ['Executive desks & storage', 'Reception & cabins', 'Clean cable management'],
    imageUrl: '/assets/nextap/service_office_interior.jpg',
    imageAlt: 'Modern executive office interior with sculptural desk, glass display cabinet, and soft lighting',
    formValue: 'Office & Commercial Interiors',
  },
  {
    id: 'wardrobes-custom-furniture',
    number: '05',
    title: 'Wardrobes & Custom Furniture',
    shortDesc:
      'Floor-to-ceiling hinged or sliding wardrobes with overhead lofts, lockable drawers, hanging sections, and made-to-measure wood furniture built on site.',
    highlights: ['Custom internal organizers', 'Hinged & sliding options', 'Durable laminates & glass'],
    imageUrl: '/src/assets/images/service_wardrobes_furniture_1797955998752.jpg',
    imageAlt: 'Floor-to-ceiling custom wardrobe with fluted oak doors, tinted glass panels, and warm interior lights',
    formValue: 'Wardrobes & Custom Furniture',
  },
  {
    id: 'tv-units-beds-sofas',
    number: '06',
    title: 'TV Units, Beds & Sofas',
    shortDesc:
      'Handcrafted living room TV units, storage beds with upholstered headboards, custom sofas, and side tables sized accurately for your rooms.',
    highlights: ['Hydraulic & drawer beds', 'Floating media consoles', 'Tailored sofa sizing'],
    imageUrl: '/src/assets/images/service_tv_beds_sofas_1797955999247.jpg',
    imageAlt: 'Custom floating walnut TV unit on stone feature wall paired with comfortable fabric sofa',
    formValue: 'TV Units, Beds & Sofas',
  },
  {
    id: 'false-ceiling-lighting',
    number: '07',
    title: 'False Ceiling & Lighting',
    shortDesc:
      'Clean gypsum false ceilings paired with warm cove LED strips, recessed spotlights, and pendant accents that give every room depth and calm.',
    highlights: ['Gypsum cove designs', 'Spot & profile lighting', 'Clean electrical routing'],
    imageUrl: '/src/assets/images/service_false_ceiling_lighting_1797955999388.jpg',
    imageAlt: 'Modern recessed gypsum false ceiling with warm indirect cove lighting and linear track lights',
    formValue: 'False Ceiling & Lighting',
  },
  {
    id: 'renovation-refurbishment',
    number: '08',
    title: 'Renovation & Refurbishment',
    shortDesc:
      'Thoughtful home refurbishment, woodwork upgrades, re-laminating, fresh painting, and room transformations that renew existing apartments cleanly.',
    highlights: ['Woodwork restoration', 'Fresh finishes & flooring', 'Complete home upgrades'],
    imageUrl: '/src/assets/images/service_renovation_refurbishment_1797956000262.jpg',
    imageAlt: 'Bright refurbished contemporary apartment living and dining room with light stone floor and warm wood',
    formValue: 'Renovation & Refurbishment',
  },
];

export type PortfolioRoom =
  | 'All'
  | 'Living Room'
  | 'Kitchen'
  | 'Bedroom'
  | 'Wardrobes'
  | 'Ceiling'
  | 'Office';

export const PORTFOLIO_FILTERS: PortfolioRoom[] = [
  'All',
  'Living Room',
  'Kitchen',
  'Bedroom',
  'Wardrobes',
  'Ceiling',
  'Office',
];

export interface PortfolioPhoto {
  id: string;
  title: string;
  room: Exclude<PortfolioRoom, 'All'>;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

// Curated finished interior design showcase — crisp, completed luxury spaces
export const PORTFOLIO_PHOTOS: PortfolioPhoto[] = [
  {
    id: 'living-fluted-walnut',
    title: 'Fluted Walnut Living Suite',
    room: 'Living Room',
    caption:
      'Floor-to-ceiling fluted walnut wall paneling with warm cove lighting, boucle sectional sofa, and travertine center table.',
    imageUrl: '/src/assets/images/hero_luxury_living_room_1797951016045.jpg',
    imageAlt:
      'Completed luxury living room with fluted walnut paneling, warm concealed LED lighting, and ivory sectional sofa',
  },
  {
    id: 'kitchen-calacatta-island',
    title: 'Calacatta & Smoked Walnut Kitchen',
    room: 'Kitchen',
    caption:
      'Handleless matte taupe and walnut cabinetry paired with a book-matched marble waterfall island and warm task lighting.',
    imageUrl: '/src/assets/images/portfolio_modular_kitchen_1797951016759.jpg',
    imageAlt:
      'Completed modern modular kitchen with marble waterfall island, matte taupe cabinets, and brass fixtures',
  },
  {
    id: 'kitchen-l-shape-walnut',
    title: 'Modern L-Shaped Walnut Kitchen',
    room: 'Kitchen',
    caption:
      'Warm walnut base drawers, soft off-white overhead storage, built-in oven and chimney, and under-cabinet LED strips.',
    imageUrl: '/src/assets/images/finished_portfolio_kitchen_1797969431666.jpg',
    imageAlt:
      'Completed Indian apartment modular kitchen with walnut lower drawers, matte cream upper cabinets, and built-in appliances',
  },
  {
    id: 'bedroom-fluted-oak',
    title: 'Fluted Oak Master Suite',
    room: 'Bedroom',
    caption:
      'Architectural fluted oak headboard wall with recessed satin brass profiles, floating nightstands, and bronze-glass wardrobe.',
    imageUrl: '/src/assets/images/portfolio_master_bedroom_1797951016291.jpg',
    imageAlt:
      'Completed luxury master bedroom with fluted oak headboard, brass inlays, warm sconces, and sliding glass wardrobe',
  },
  {
    id: 'wardrobe-teak-louvers',
    title: 'Teak Louver Sliding Wardrobe Suite',
    room: 'Wardrobes',
    caption:
      'Full-height sliding wardrobe combining warm louvered teak doors with tinted mirror glass and soft neutral bedroom styling.',
    imageUrl: '/src/assets/images/finished_portfolio_wardrobe_suite_1797969430122.jpg',
    imageAlt:
      'Completed bedroom featuring a custom floor-to-ceiling sliding wardrobe with louvered teak wood and bronze glass doors',
  },
  {
    id: 'dining-solid-teak',
    title: 'Sculpted Teak Dining Room',
    room: 'Living Room',
    caption:
      'Custom eight-seater solid teak dining table, upholstered sand chairs, fluted-glass crockery credenza, and bronze chandelier.',
    imageUrl: '/src/assets/images/portfolio_dining_space_1797951016548.jpg',
    imageAlt:
      'Completed dining room with solid teak wood table, upholstered chairs, fluted glass sideboard, and textured accent wall',
  },
  {
    id: 'ceiling-recessed-cove',
    title: 'Layered Gypsum Ceiling & Lighting',
    room: 'Ceiling',
    caption:
      'Rounded recessed false ceiling coves with 3000K indirect glow, slim magnetic track lighting, and linear brass pendant.',
    imageUrl: '/src/assets/images/service_false_ceiling_lighting_1797955999388.jpg',
    imageAlt:
      'Completed living and dining space showcasing recessed gypsum false ceiling with warm cove LEDs and black track lights',
  },
  {
    id: 'foyer-onyx-partition',
    title: 'Backlit Onyx Foyer & Slatted Screen',
    room: 'Ceiling',
    caption:
      'Floor-to-ceiling solid teak louver partition paired with a softly backlit honey onyx niche and floating stone console.',
    imageUrl: '/src/assets/images/portfolio_foyer_joinery_1797951016238.jpg',
    imageAlt:
      'Completed luxury entryway foyer with fluted teak privacy screen, backlit onyx marble niche, and recessed ceiling lighting',
  },
  {
    id: 'office-walnut-study',
    title: 'Walnut Executive Study & Library',
    room: 'Office',
    caption:
      'Custom smoked walnut desk, illuminated floor-to-ceiling display library, acoustic slatted wall, and leather lounge chair.',
    imageUrl: '/src/assets/images/portfolio_executive_office_1797951017409.jpg',
    imageAlt:
      'Completed modern executive office with walnut desk, LED-lit bookcase, acoustic timber slats, and lounge seating',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Quality Materials & Finish',
    description:
      'Every cabinet, wardrobe, and piece of furniture is crafted with durable materials, clean edges, and long-lasting hardware suited for daily use.',
  },
  {
    number: '02',
    title: 'On-Time Delivery',
    description:
      'Clear schedules and coordinated site execution ensure your home or office interior is completed as promised—repeatedly praised in our Google reviews.',
  },
  {
    number: '03',
    title: 'Owner Checks Every Detail',
    description:
      'The owner personally oversees even the smallest details on site, maintaining strict attention to alignment, fit, and finishing quality throughout.',
  },
  {
    number: '04',
    title: 'Multiple Design Options',
    description:
      'You receive practical suggestions and multiple material, layout, and finish options so every choice fits your taste and budget comfortably.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    description: 'Call or WhatsApp to share your room goals, style preferences, and approximate budget.',
  },
  {
    step: '02',
    title: 'Site Visit',
    description: 'We visit your home or office to take accurate measurements and understand natural light and layout.',
  },
  {
    step: '03',
    title: 'Design & Quote',
    description: 'Review layout options, material finishes, and a clear itemized estimate before work begins.',
  },
  {
    step: '04',
    title: 'Build',
    description: 'Skilled craftsmen fabricate your furniture, modular units, ceilings, and woodwork with close supervision.',
  },
  {
    step: '05',
    title: 'Installation',
    description: 'Careful fitting, alignment checks, and final walkthrough so your space is ready to enjoy.',
  },
];

export interface ClientReview {
  id: string;
  author: string;
  rating: 5;
  quote?: string;
  tags?: string[];
  service?: string;
}

// EXACT verbatim reviews supplied by the business owner — do NOT alter wording
export const GOOGLE_REVIEWS: ClientReview[] = [
  {
    id: 'rajesh-shirke',
    author: 'Rajesh Shirke',
    rating: 5,
    quote:
      'Best interior designer in santacruz with quality products and design. Much appreciated for being on time. Cheers guys. Highly recommended.',
  },
  {
    id: 'harshal-lahane',
    author: 'Harshal Lahane',
    rating: 5,
    quote:
      'The owner itself \nsees each and every small details of work...and makes it sure that the works get delivered in time.. quality is really worth when it comes to spending ..Highly recommended',
  },
  {
    id: 'gopichand-kokirkar',
    author: 'Gopichand Kokirkar',
    rating: 5,
    quote:
      'One of Finest Quality of work delivered by Hariom Furniture team. Highly recommended',
  },
  {
    id: 'dashrath-anand',
    author: 'Dashrath Anand',
    rating: 5,
    quote:
      'A very innovative and modern way to build and decorate your own Home.',
  },
  {
    id: 'rony03-talekar',
    author: 'Rony03 Talekar',
    rating: 5,
    quote:
      'Very helpful & \nKnowledgeable, Best part is giving multiple options and suggestions, Highly recommended',
  },
  {
    id: 'sr-dholiya',
    author: "SR Dholiya Film's",
    rating: 5,
    quote: 'Very good work',
  },
  {
    id: 'prashant-susare',
    author: 'prashant susare',
    rating: 5,
    quote: 'Best interior designer',
  },
  {
    id: 'rajesh-salvi',
    author: 'Rajesh Arvind Salvi',
    rating: 5,
    quote: 'Amazing interior',
  },
  // Tag-only rating cards (no quote text)
  {
    id: 'aarush',
    author: 'Aarush',
    rating: 5,
    tags: ['Responsiveness', 'Punctuality', 'Quality', 'Professionalism', 'Value'],
    service: 'Refurbishment',
  },
  {
    id: 'rohan-acharekar',
    author: 'rohan acharekar',
    rating: 5,
    tags: ['Responsiveness', 'Punctuality', 'Quality', 'Professionalism', 'Value'],
  },
  {
    id: 'pankaj-naik',
    author: 'pankaj naik',
    rating: 5,
    tags: ['Punctuality', 'Quality', 'Professionalism', 'Value'],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cost',
    question: 'How much does a home interior or modular kitchen cost?',
    answer:
      'Pricing depends on your carpet area, room scope, material grade, finish selection (laminate, acrylic, PU, or veneer), and hardware choices. After understanding your requirements, we share a clear, itemized estimate tailored to your budget.',
  },
  {
    id: 'timeline',
    question: 'How long does it take to complete a project?',
    answer:
      'Single furniture pieces, wardrobes, or modular kitchens generally finish faster than full-home turnkey interiors. Exact start and handover dates are planned together before fabrication begins so everything stays on schedule.',
  },
  {
    id: 'site-visit',
    question: 'Do you offer a site visit in Santacruz East and nearby areas?',
    answer:
      'Yes, we arrange on-site visits to take measurements, review existing walls and electrical points, and discuss layout and finish options directly at your home or office.',
  },
  {
    id: 'materials',
    question: 'What materials and finishes do you work with?',
    answer:
      'We work with durable plywood options suitable for Mumbai conditions, branded laminates, glass shutters, veneers, solid wood, gypsum false ceilings, and smooth-closing hardware. Multiple sample options are shown so you can pick what fits best.',
  },
  {
    id: 'service-areas',
    question: 'Which areas of Mumbai do you serve?',
    answer:
      'Based in Vakola, Santacruz East (400055), we primarily serve Santacruz East, Vakola, Bandra, Kurla, Vile Parle, Andheri, and surrounding Mumbai neighborhoods depending on project scope.',
  },
];

export const SERVICE_FORM_OPTIONS = [
  'Full Home & Residential Interiors',
  'Modular Kitchens',
  'Bedroom & Living Room Designs',
  'Wardrobes & Custom Furniture',
  'TV Units, Beds & Sofas',
  'False Ceiling & Lighting',
  'Office & Commercial Interiors',
  'Renovation & Refurbishment',
];

export const BUDGET_OPTIONS = [
  'Under ₹2 Lakhs',
  '₹2 – ₹5 Lakhs',
  '₹5 – ₹10 Lakhs',
  '₹10 – ₹20 Lakhs',
  '₹20 Lakhs+',
  'Need Quote / Not Sure Yet',
];
