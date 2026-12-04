export type BookingStatus =
  | 'Pending'
  | 'Under Review'
  | 'Quotation Sent'
  | 'Confirmed'
  | 'Cancelled'
  | 'Completed';

export type JourneyType = 'one-way' | 'return' | 'multi-stop';

export type EnquiryStatus = 'New' | 'In Progress' | 'Resolved';

export interface BookingRecord {
  id: number;
  referenceCode: string;
  fullName: string;
  email: string;
  phoneCountryCode: string;
  phoneNumber: string;
  pickupLocation: string;
  destination: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string | null;
  returnTime: string | null;
  passengerCount: number;
  vehicleType: string;
  journeyType: JourneyType;
  additionalStops: string | null;
  luggageRequirements: string;
  specialRequirements: string | null;
  additionalNotes: string | null;
  estimatedDistanceKm: number | null;
  estimatedDurationMin: number | null;
  status: BookingStatus;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryRecord {
  id: number;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  shortSummary: string;
  capacityRange: string;
  intro: string;
  highlights: string[];
  idealFor: string[];
  faqs: FaqEntry[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  imageUrl: string | null;
  active: boolean;
}

export interface DestinationRoute {
  destination: string;
  distanceNote: string;
  corridor: string;
}

export interface DestinationPageData {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  intro: string;
  attractions: string[];
  servicesAvailable: string[];
  popularRoutes: DestinationRoute[];
  faqs: FaqEntry[];
  seoTitle: string;
  seoDescription: string;
  lat: number;
  lng: number;
  imageUrl: string | null;
  active: boolean;
}

export interface FaqRecord {
  id: number;
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface SiteContentRecord {
  key: string;
  label: string;
  value: string;
  updatedAt: string;
}

export interface FleetCategory {
  id: string;
  name: string;
  seatRange: string;
  luggageNote: string;
  summary: string;
  amenities: string[];
  imageUrl: string;
}
