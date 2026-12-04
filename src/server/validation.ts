import { z } from 'zod';

export const BOOKING_STATUSES = [
  'Pending',
  'Under Review',
  'Quotation Sent',
  'Confirmed',
  'Cancelled',
  'Completed',
] as const;

export const JOURNEY_TYPES = ['one-way', 'return', 'multi-stop'] as const;
export const ENQUIRY_STATUSES = ['New', 'In Progress', 'Resolved'] as const;

export const cleanText = (val: string): string =>
  val.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();

export const cleanMultiline = (val: string): string =>
  val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

export const bookingSubmissionSchema = z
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
    // Anti-spam & bot protection fields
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

export const contactSubmissionSchema = z.object({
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

export const adminBookingUpdateSchema = z.object({
  status: z.enum(BOOKING_STATUSES),
  adminNotes: z.string().trim().max(1500).optional().or(z.literal('')),
});

export const adminEnquiryUpdateSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES),
});

export const adminDestinationUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100),
  region: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(10).max(260),
  intro: z.string().trim().min(20).max(2500),
  seoTitle: z.string().trim().min(10).max(120),
  seoDescription: z.string().trim().min(30).max(220),
  active: z.boolean(),
});

export const adminServiceUpdateSchema = z.object({
  title: z.string().trim().min(2).max(100),
  shortSummary: z.string().trim().min(10).max(300),
  capacityRange: z.string().trim().min(2).max(80),
  intro: z.string().trim().min(20).max(2500),
  seoTitle: z.string().trim().min(10).max(120),
  seoDescription: z.string().trim().min(30).max(220),
  active: z.boolean(),
});

export const adminFaqSchema = z.object({
  category: z.string().trim().min(2).max(60),
  question: z.string().trim().min(6).max(300),
  answer: z.string().trim().min(10).max(2000),
  sortOrder: z.coerce.number().int().min(0).max(999).default(10),
});

export const adminSiteContentSchema = z.object({
  value: z.string().trim().min(2).max(1000),
});

export const adminAuthSchema = z.object({
  email: z.string().trim().email('Enter a valid operator email').max(160),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
});
