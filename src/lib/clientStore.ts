import { z } from 'zod';
import {
  INITIAL_DESTINATIONS,
  INITIAL_FAQS,
  INITIAL_SERVICES,
  INITIAL_SITE_CONTENT,
} from '../content/seedContent.ts';
import type {
  BookingRecord,
  BookingStatus,
  DestinationPageData,
  EnquiryRecord,
  EnquiryStatus,
  FaqRecord,
  JourneyType,
  ServicePageData,
  SiteContentRecord,
} from '../types/platform.ts';

const STORAGE_KEYS = {
  bookings: 'albion_gui_bookings_v1',
  enquiries: 'albion_gui_enquiries_v1',
  services: 'albion_gui_services_v1',
  destinations: 'albion_gui_destinations_v1',
  faqs: 'albion_gui_faqs_v1',
  content: 'albion_gui_content_v1',
} as const;

export const BOOKING_STATUS_OPTIONS: BookingStatus[] = [
  'Pending',
  'Under Review',
  'Quotation Sent',
  'Confirmed',
  'Cancelled',
  'Completed',
];

const JOURNEY_TYPES = ['one-way', 'return', 'multi-stop'] as const;

export const bookingFormSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
    email: z.string().trim().email('Please enter a valid email address').max(160),
    phoneCountryCode: z
      .string()
      .trim()
      .regex(/^\+\d{1,4}$/, 'Select a valid country dialling code'),
    phoneNumber: z
      .string()
      .trim()
      .min(6, 'Please enter a valid telephone number')
      .max(24)
      .regex(/^[0-9\s\-()]{6,24}$/, 'Telephone number contains invalid characters'),
    pickupLocation: z.string().trim().min(2, 'Pickup location is required').max(240),
    destination: z.string().trim().min(2, 'Destination is required').max(240),
    pickupDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid pickup date'),
    pickupTime: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid pickup time'),
    returnDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid return date')
      .optional()
      .or(z.literal('')),
    returnTime: z
      .string()
      .regex(/^\d{2}:\d{2}$/, 'Invalid return time')
      .optional()
      .or(z.literal('')),
    passengerCount: z.coerce
      .number()
      .int()
      .min(1, 'At least 1 passenger is required')
      .max(500, 'For groups over 500 please contact our operations desk'),
    vehicleType: z.string().trim().min(2, 'Select a bus or coach type').max(120),
    journeyType: z.enum(JOURNEY_TYPES),
    additionalStops: z.string().trim().max(800).optional().or(z.literal('')),
    luggageRequirements: z.string().trim().min(2, 'Select luggage requirements').max(160),
    specialRequirements: z.string().trim().max(600).optional().or(z.literal('')),
    additionalNotes: z.string().trim().max(1500).optional().or(z.literal('')),
    estimatedDistanceKm: z.number().nonnegative().max(10000).nullable().optional(),
    estimatedDurationMin: z.number().int().nonnegative().max(20000).nullable().optional(),
    websiteUrl: z.string().max(120).optional().or(z.literal('')),
    formLoadedAt: z.number().int().positive(),
    challengeAnswer: z.coerce.number().int(),
    challengeExpected: z.coerce.number().int(),
  })
  .superRefine((data, ctx) => {
    if (data.journeyType === 'return' && !data.returnDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date is required for a return journey',
      });
    }
    if (data.returnDate && data.returnDate < data.pickupDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date cannot be earlier than pickup date',
      });
    }
    if (data.journeyType === 'multi-stop' && (!data.additionalStops || data.additionalStops.trim().length < 3)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['additionalStops'],
        message: 'Please list your planned additional stops for a multi-stop journey',
      });
    }
  });

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Valid email address is required').max(160),
  phone: z.string().trim().max(32).optional().or(z.literal('')),
  subject: z.string().trim().min(3, 'Subject is required').max(160),
  message: z.string().trim().min(10, 'Please include at least 10 characters').max(2000),
  websiteUrl: z.string().max(120).optional().or(z.literal('')),
  formLoadedAt: z.number().int().positive(),
  challengeAnswer: z.coerce.number().int(),
  challengeExpected: z.coerce.number().int(),
});

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browser modes
  }
}

function generateReference(prefix: string): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `${prefix}-${year}-${suffix}`;
}

export function getServicesCatalog(includeInactive = false): ServicePageData[] {
  const list = readStorage<ServicePageData[]>(STORAGE_KEYS.services, INITIAL_SERVICES);
  return includeInactive ? list : list.filter((s) => s.active);
}

export function saveServiceItem(slug: string, patch: Partial<ServicePageData>): ServicePageData[] {
  const current = getServicesCatalog(true);
  const next = current.map((item) => (item.slug === slug ? { ...item, ...patch } : item));
  writeStorage(STORAGE_KEYS.services, next);
  return next;
}

export function getDestinationsCatalog(includeInactive = false): DestinationPageData[] {
  const list = readStorage<DestinationPageData[]>(STORAGE_KEYS.destinations, INITIAL_DESTINATIONS);
  return includeInactive ? list : list.filter((d) => d.active);
}

export function saveDestinationItem(
  slug: string,
  patch: Partial<DestinationPageData>,
): DestinationPageData[] {
  const current = getDestinationsCatalog(true);
  const next = current.map((item) => (item.slug === slug ? { ...item, ...patch } : item));
  writeStorage(STORAGE_KEYS.destinations, next);
  return next;
}

export function getFaqsCatalog(): FaqRecord[] {
  return readStorage<FaqRecord[]>(STORAGE_KEYS.faqs, INITIAL_FAQS);
}

export function addFaqItem(input: {
  category: string;
  question: string;
  answer: string;
}): FaqRecord[] {
  const current = getFaqsCatalog();
  const nextId = current.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const next: FaqRecord[] = [
    ...current,
    {
      id: nextId,
      category: input.category.trim(),
      question: input.question.trim(),
      answer: input.answer.trim(),
      sortOrder: current.length + 1,
    },
  ];
  writeStorage(STORAGE_KEYS.faqs, next);
  return next;
}

export function deleteFaqItem(id: number): FaqRecord[] {
  const next = getFaqsCatalog().filter((f) => f.id !== id);
  writeStorage(STORAGE_KEYS.faqs, next);
  return next;
}

export function getSiteContentCatalog(): SiteContentRecord[] {
  return readStorage<SiteContentRecord[]>(STORAGE_KEYS.content, INITIAL_SITE_CONTENT);
}

export function updateSiteContentItem(key: string, value: string): SiteContentRecord[] {
  const now = new Date().toISOString();
  const next = getSiteContentCatalog().map((item) =>
    item.key === key ? { ...item, value: value.trim(), updatedAt: now } : item,
  );
  writeStorage(STORAGE_KEYS.content, next);
  return next;
}

export function getBookingsList(filters?: { status?: string; search?: string }): BookingRecord[] {
  const all = readStorage<BookingRecord[]>(STORAGE_KEYS.bookings, []);
  const status = filters?.status || 'All';
  const search = (filters?.search || '').trim().toLowerCase();

  return all.filter((bk) => {
    if (status !== 'All' && bk.status !== status) return false;
    if (!search) return true;
    return (
      bk.referenceCode.toLowerCase().includes(search) ||
      bk.fullName.toLowerCase().includes(search) ||
      bk.email.toLowerCase().includes(search) ||
      bk.pickupLocation.toLowerCase().includes(search) ||
      bk.destination.toLowerCase().includes(search)
    );
  });
}

export function submitBookingGui(rawPayload: unknown):
  | { ok: true; booking: BookingRecord }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> } {
  const parsed = bookingFormSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid booking details provided.',
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = parsed.data;
  if (data.websiteUrl && data.websiteUrl.trim().length > 0) {
    return { ok: false, error: 'Automated submission detected.' };
  }
  if (Date.now() - data.formLoadedAt < 1800) {
    return { ok: false, error: 'Please review your journey details before submitting.' };
  }
  if (data.challengeAnswer !== data.challengeExpected) {
    return {
      ok: false,
      error: 'Verification check answer is incorrect. Please check the simple sum and try again.',
    };
  }

  const existing = getBookingsList();
  const tenMinutesAgo = Date.now() - 10 * 60 * 1000;
  const normalizedEmail = data.email.trim().toLowerCase();
  const duplicate = existing.find(
    (b) =>
      b.email.toLowerCase() === normalizedEmail &&
      b.pickupLocation.toLowerCase() === data.pickupLocation.trim().toLowerCase() &&
      b.destination.toLowerCase() === data.destination.trim().toLowerCase() &&
      b.pickupDate === data.pickupDate &&
      b.vehicleType === data.vehicleType &&
      new Date(b.createdAt).getTime() >= tenMinutesAgo,
  );

  if (duplicate) {
    return {
      ok: false,
      error: `A matching quotation request was already logged in the last 10 minutes (Reference: ${duplicate.referenceCode}).`,
    };
  }

  const now = new Date().toISOString();
  const nextId = existing.reduce((max, b) => Math.max(max, b.id), 0) + 1;

  const newBooking: BookingRecord = {
    id: nextId,
    referenceCode: generateReference('ACW'),
    fullName: data.fullName.trim(),
    email: normalizedEmail,
    phoneCountryCode: data.phoneCountryCode.trim(),
    phoneNumber: data.phoneNumber.trim(),
    pickupLocation: data.pickupLocation.trim(),
    destination: data.destination.trim(),
    pickupDate: data.pickupDate,
    pickupTime: data.pickupTime,
    returnDate: data.returnDate || null,
    returnTime: data.returnTime || null,
    passengerCount: data.passengerCount,
    vehicleType: data.vehicleType,
    journeyType: data.journeyType as JourneyType,
    additionalStops: data.additionalStops?.trim() || null,
    luggageRequirements: data.luggageRequirements,
    specialRequirements: data.specialRequirements?.trim() || null,
    additionalNotes: data.additionalNotes?.trim() || null,
    estimatedDistanceKm: data.estimatedDistanceKm ?? null,
    estimatedDurationMin: data.estimatedDurationMin ?? null,
    status: 'Pending',
    adminNotes: null,
    createdAt: now,
    updatedAt: now,
  };

  writeStorage(STORAGE_KEYS.bookings, [newBooking, ...existing]);
  return { ok: true, booking: newBooking };
}

export function lookupBookingGui(referenceCode: string, email: string): BookingRecord | null {
  const ref = referenceCode.trim().toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();
  if (ref.length < 6 || !normalizedEmail.includes('@')) return null;

  return (
    getBookingsList().find(
      (b) => b.referenceCode.toUpperCase() === ref && b.email.toLowerCase() === normalizedEmail,
    ) ?? null
  );
}

export function updateBookingGui(
  id: number,
  status: BookingStatus,
  adminNotes?: string,
): BookingRecord[] {
  const now = new Date().toISOString();
  const next = getBookingsList().map((b) =>
    b.id === id
      ? {
          ...b,
          status,
          adminNotes: adminNotes !== undefined ? adminNotes.trim() || null : b.adminNotes,
          updatedAt: now,
        }
      : b,
  );
  writeStorage(STORAGE_KEYS.bookings, next);
  return next;
}

export function getEnquiriesList(): EnquiryRecord[] {
  return readStorage<EnquiryRecord[]>(STORAGE_KEYS.enquiries, []);
}

export function submitContactGui(rawPayload: unknown):
  | { ok: true; enquiry: EnquiryRecord }
  | { ok: false; error: string } {
  const parsed = contactFormSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || 'Please check your message fields and try again.',
    };
  }
  const data = parsed.data;
  if (data.websiteUrl && data.websiteUrl.trim().length > 0) {
    return { ok: false, error: 'Automated submission detected.' };
  }
  if (Date.now() - data.formLoadedAt < 1800) {
    return { ok: false, error: 'Please review your message before sending.' };
  }
  if (data.challengeAnswer !== data.challengeExpected) {
    return {
      ok: false,
      error: 'Verification check answer is incorrect. Please check the simple sum and try again.',
    };
  }

  const existing = getEnquiriesList();
  const nextId = existing.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const enquiry: EnquiryRecord = {
    id: nextId,
    referenceCode: generateReference('ENQ'),
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone?.trim() || null,
    subject: data.subject.trim(),
    message: data.message.trim(),
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.enquiries, [enquiry, ...existing]);
  return { ok: true, enquiry };
}

export function updateEnquiryStatusGui(id: number, status: EnquiryStatus): EnquiryRecord[] {
  const next = getEnquiriesList().map((e) => (e.id === id ? { ...e, status } : e));
  writeStorage(STORAGE_KEYS.enquiries, next);
  return next;
}

export function getOverviewStatsGui() {
  const bookings = getBookingsList();
  const enquiries = getEnquiriesList();
  return {
    totalBookings: bookings.length,
    pendingEnquiries: bookings.filter(
      (b) => b.status === 'Pending' || b.status === 'Under Review',
    ).length,
    confirmedBookings: bookings.filter((b) => b.status === 'Confirmed').length,
    cancelledBookings: bookings.filter((b) => b.status === 'Cancelled').length,
    completedBookings: bookings.filter((b) => b.status === 'Completed').length,
    openContactMessages: enquiries.filter((e) => e.status !== 'Resolved').length,
    recentBookings: bookings.slice(0, 8),
  };
}
