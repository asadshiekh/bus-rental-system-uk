import crypto from 'crypto';
import { db } from './db.ts';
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

interface RawServiceRow {
  slug: string;
  title: string;
  short_summary: string;
  capacity_range: string;
  intro: string;
  highlights_json: string;
  ideal_for_json: string;
  faqs_json: string;
  related_slugs_json: string;
  seo_title: string;
  seo_description: string;
  image_url: string | null;
  active: number;
}

interface RawDestinationRow {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  intro: string;
  attractions_json: string;
  services_available_json: string;
  popular_routes_json: string;
  faqs_json: string;
  seo_title: string;
  seo_description: string;
  lat: number;
  lng: number;
  image_url: string | null;
  active: number;
}

interface RawBookingRow {
  id: number;
  reference_code: string;
  full_name: string;
  email: string;
  phone_country_code: string;
  phone_number: string;
  pickup_location: string;
  destination: string;
  pickup_date: string;
  pickup_time: string;
  return_date: string | null;
  return_time: string | null;
  passenger_count: number;
  vehicle_type: string;
  journey_type: string;
  additional_stops: string | null;
  luggage_requirements: string;
  special_requirements: string | null;
  additional_notes: string | null;
  estimated_distance_km: number | null;
  estimated_duration_min: number | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

function mapBooking(row: RawBookingRow): BookingRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    email: row.email,
    phoneCountryCode: row.phone_country_code,
    phoneNumber: row.phone_number,
    pickupLocation: row.pickup_location,
    destination: row.destination,
    pickupDate: row.pickup_date,
    pickupTime: row.pickup_time,
    returnDate: row.return_date,
    returnTime: row.return_time,
    passengerCount: row.passenger_count,
    vehicleType: row.vehicle_type,
    journeyType: row.journey_type as JourneyType,
    additionalStops: row.additional_stops,
    luggageRequirements: row.luggage_requirements,
    specialRequirements: row.special_requirements,
    additionalNotes: row.additional_notes,
    estimatedDistanceKm: row.estimated_distance_km,
    estimatedDurationMin: row.estimated_duration_min,
    status: row.status as BookingStatus,
    adminNotes: row.admin_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapService(row: RawServiceRow): ServicePageData {
  return {
    slug: row.slug,
    title: row.title,
    shortSummary: row.short_summary,
    capacityRange: row.capacity_range,
    intro: row.intro,
    highlights: JSON.parse(row.highlights_json),
    idealFor: JSON.parse(row.ideal_for_json),
    faqs: JSON.parse(row.faqs_json),
    relatedSlugs: JSON.parse(row.related_slugs_json),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    imageUrl: row.image_url,
    active: row.active === 1,
  };
}

function mapDestination(row: RawDestinationRow): DestinationPageData {
  return {
    slug: row.slug,
    name: row.name,
    region: row.region,
    tagline: row.tagline,
    intro: row.intro,
    attractions: JSON.parse(row.attractions_json),
    servicesAvailable: JSON.parse(row.services_available_json),
    popularRoutes: JSON.parse(row.popular_routes_json),
    faqs: JSON.parse(row.faqs_json),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    lat: row.lat,
    lng: row.lng,
    imageUrl: row.image_url,
    active: row.active === 1,
  };
}

export function listServices(includeInactive = false): ServicePageData[] {
  const sql = includeInactive
    ? 'SELECT * FROM services ORDER BY title ASC'
    : 'SELECT * FROM services WHERE active = 1 ORDER BY title ASC';
  const rows = db.prepare(sql).all() as unknown as RawServiceRow[];
  return rows.map(mapService);
}

export function getServiceBySlug(slug: string): ServicePageData | null {
  const row = db
    .prepare('SELECT * FROM services WHERE slug = ?')
    .get(slug) as unknown as RawServiceRow | undefined;
  return row ? mapService(row) : null;
}

export function updateService(
  slug: string,
  data: {
    title: string;
    shortSummary: string;
    capacityRange: string;
    intro: string;
    seoTitle: string;
    seoDescription: string;
    active: boolean;
  },
): ServicePageData | null {
  const result = db
    .prepare(
      `UPDATE services
       SET title = ?, short_summary = ?, capacity_range = ?, intro = ?, seo_title = ?, seo_description = ?, active = ?
       WHERE slug = ?`,
    )
    .run(
      data.title,
      data.shortSummary,
      data.capacityRange,
      data.intro,
      data.seoTitle,
      data.seoDescription,
      data.active ? 1 : 0,
      slug,
    );
  if (result.changes === 0) return null;
  return getServiceBySlug(slug);
}

export function listDestinations(includeInactive = false): DestinationPageData[] {
  const sql = includeInactive
    ? 'SELECT * FROM destinations ORDER BY name ASC'
    : 'SELECT * FROM destinations WHERE active = 1 ORDER BY name ASC';
  const rows = db.prepare(sql).all() as unknown as RawDestinationRow[];
  return rows.map(mapDestination);
}

export function getDestinationBySlug(slug: string): DestinationPageData | null {
  const row = db
    .prepare('SELECT * FROM destinations WHERE slug = ?')
    .get(slug) as unknown as RawDestinationRow | undefined;
  return row ? mapDestination(row) : null;
}

export function updateDestination(
  slug: string,
  data: {
    name: string;
    region: string;
    tagline: string;
    intro: string;
    seoTitle: string;
    seoDescription: string;
    active: boolean;
  },
): DestinationPageData | null {
  const result = db
    .prepare(
      `UPDATE destinations
       SET name = ?, region = ?, tagline = ?, intro = ?, seo_title = ?, seo_description = ?, active = ?
       WHERE slug = ?`,
    )
    .run(
      data.name,
      data.region,
      data.tagline,
      data.intro,
      data.seoTitle,
      data.seoDescription,
      data.active ? 1 : 0,
      slug,
    );
  if (result.changes === 0) return null;
  return getDestinationBySlug(slug);
}

export function listFaqs(): FaqRecord[] {
  const rows = db
    .prepare('SELECT id, category, question, answer, sort_order FROM faqs ORDER BY sort_order ASC, id ASC')
    .all() as Array<{ id: number; category: string; question: string; answer: string; sort_order: number }>;
  return rows.map((r) => ({
    id: r.id,
    category: r.category,
    question: r.question,
    answer: r.answer,
    sortOrder: r.sort_order,
  }));
}

export function createFaq(input: {
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
}): FaqRecord {
  const result = db
    .prepare('INSERT INTO faqs (category, question, answer, sort_order) VALUES (?, ?, ?, ?)')
    .run(input.category, input.question, input.answer, input.sortOrder);
  return {
    id: Number(result.lastInsertRowid),
    category: input.category,
    question: input.question,
    answer: input.answer,
    sortOrder: input.sortOrder,
  };
}

export function updateFaq(
  id: number,
  input: { category: string; question: string; answer: string; sortOrder: number },
): FaqRecord | null {
  const result = db
    .prepare('UPDATE faqs SET category = ?, question = ?, answer = ?, sort_order = ? WHERE id = ?')
    .run(input.category, input.question, input.answer, input.sortOrder, id);
  if (result.changes === 0) return null;
  return { id, ...input };
}

export function deleteFaq(id: number): boolean {
  const result = db.prepare('DELETE FROM faqs WHERE id = ?').run(id);
  return result.changes > 0;
}

export function listSiteContent(): SiteContentRecord[] {
  const rows = db
    .prepare('SELECT key, label, value, updated_at FROM site_content ORDER BY key ASC')
    .all() as Array<{ key: string; label: string; value: string; updated_at: string }>;
  return rows.map((r) => ({
    key: r.key,
    label: r.label,
    value: r.value,
    updatedAt: r.updated_at,
  }));
}

export function updateSiteContent(key: string, value: string): SiteContentRecord | null {
  const now = new Date().toISOString();
  const result = db
    .prepare('UPDATE site_content SET value = ?, updated_at = ? WHERE key = ?')
    .run(value, now, key);
  if (result.changes === 0) return null;
  const row = db
    .prepare('SELECT key, label, value, updated_at FROM site_content WHERE key = ?')
    .get(key) as { key: string; label: string; value: string; updated_at: string };
  return {
    key: row.key,
    label: row.label,
    value: row.value,
    updatedAt: row.updated_at,
  };
}

export function computeSubmissionHash(input: {
  email: string;
  pickupLocation: string;
  destination: string;
  pickupDate: string;
  vehicleType: string;
}): string {
  const raw = [
    input.email.toLowerCase().trim(),
    input.pickupLocation.toLowerCase().trim(),
    input.destination.toLowerCase().trim(),
    input.pickupDate.trim(),
    input.vehicleType.toLowerCase().trim(),
  ].join('|');
  return crypto.createHash('sha256').update(raw).digest('hex');
}

export function findRecentDuplicateBooking(submissionHash: string): BookingRecord | null {
  const cutoffIso = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const row = db
    .prepare(
      `SELECT * FROM bookings
       WHERE submission_hash = ? AND created_at >= ?
       ORDER BY id DESC LIMIT 1`,
    )
    .get(submissionHash, cutoffIso) as unknown as RawBookingRow | undefined;
  return row ? mapBooking(row) : null;
}

function generateBookingReference(): string {
  const year = new Date().getUTCFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const bytes = crypto.randomBytes(5);
  for (let i = 0; i < 5; i += 1) {
    suffix += chars[bytes[i] % chars.length];
  }
  return `ACW-${year}-${suffix}`;
}

export function createBooking(input: {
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
  submissionHash: string;
}): BookingRecord {
  const now = new Date().toISOString();
  let ref = generateBookingReference();
  while (db.prepare('SELECT 1 FROM bookings WHERE reference_code = ?').get(ref)) {
    ref = generateBookingReference();
  }

  const result = db
    .prepare(
      `INSERT INTO bookings (
        reference_code, full_name, email, phone_country_code, phone_number,
        pickup_location, destination, pickup_date, pickup_time, return_date, return_time,
        passenger_count, vehicle_type, journey_type, additional_stops,
        luggage_requirements, special_requirements, additional_notes,
        estimated_distance_km, estimated_duration_min, status, admin_notes,
        submission_hash, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', NULL, ?, ?, ?)`,
    )
    .run(
      ref,
      input.fullName,
      input.email,
      input.phoneCountryCode,
      input.phoneNumber,
      input.pickupLocation,
      input.destination,
      input.pickupDate,
      input.pickupTime,
      input.returnDate,
      input.returnTime,
      input.passengerCount,
      input.vehicleType,
      input.journeyType,
      input.additionalStops,
      input.luggageRequirements,
      input.specialRequirements,
      input.additionalNotes,
      input.estimatedDistanceKm,
      input.estimatedDurationMin,
      input.submissionHash,
      now,
      now,
    );

  const created = db
    .prepare('SELECT * FROM bookings WHERE id = ?')
    .get(Number(result.lastInsertRowid)) as unknown as RawBookingRow;
  return mapBooking(created);
}

export function lookupBookingStatus(referenceCode: string, email: string): {
  referenceCode: string;
  status: BookingStatus;
  pickupLocation: string;
  destination: string;
  pickupDate: string;
  pickupTime: string;
  vehicleType: string;
  passengerCount: number;
  createdAt: string;
  updatedAt: string;
} | null {
  const row = db
    .prepare(
      `SELECT reference_code, status, pickup_location, destination, pickup_date, pickup_time,
              vehicle_type, passenger_count, created_at, updated_at
       FROM bookings
       WHERE UPPER(reference_code) = UPPER(?) AND LOWER(email) = LOWER(?)`,
    )
    .get(referenceCode.trim(), email.trim()) as
    | {
        reference_code: string;
        status: string;
        pickup_location: string;
        destination: string;
        pickup_date: string;
        pickup_time: string;
        vehicle_type: string;
        passenger_count: number;
        created_at: string;
        updated_at: string;
      }
    | undefined;

  if (!row) return null;
  return {
    referenceCode: row.reference_code,
    status: row.status as BookingStatus,
    pickupLocation: row.pickup_location,
    destination: row.destination,
    pickupDate: row.pickup_date,
    pickupTime: row.pickup_time,
    vehicleType: row.vehicle_type,
    passengerCount: row.passenger_count,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function listBookings(filters: {
  status?: string;
  search?: string;
}): BookingRecord[] {
  const conditions: string[] = [];
  const params: Array<string | number> = [];

  if (filters.status && filters.status !== 'All') {
    conditions.push('status = ?');
    params.push(filters.status);
  }
  if (filters.search && filters.search.trim().length > 0) {
    const term = `%${filters.search.trim()}%`;
    conditions.push(
      '(reference_code LIKE ? OR full_name LIKE ? OR email LIKE ? OR pickup_location LIKE ? OR destination LIKE ?)',
    );
    params.push(term, term, term, term, term);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const sql = `SELECT * FROM bookings ${whereClause} ORDER BY created_at DESC LIMIT 200`;
  const rows = db.prepare(sql).all(...params) as unknown as RawBookingRow[];
  return rows.map(mapBooking);
}

export function updateBookingStatus(
  id: number,
  status: BookingStatus,
  adminNotes?: string,
): BookingRecord | null {
  const now = new Date().toISOString();
  const result = db
    .prepare('UPDATE bookings SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?')
    .run(status, adminNotes ?? null, now, id);
  if (result.changes === 0) return null;
  const row = db
    .prepare('SELECT * FROM bookings WHERE id = ?')
    .get(id) as unknown as RawBookingRow;
  return mapBooking(row);
}

export function getAdminOverviewStats() {
  const counts = db
    .prepare(
      `SELECT
        COUNT(*) as totalBookings,
        SUM(CASE WHEN status IN ('Pending', 'Under Review', 'Quotation Sent') THEN 1 ELSE 0 END) as pendingEnquiries,
        SUM(CASE WHEN status = 'Confirmed' THEN 1 ELSE 0 END) as confirmedBookings,
        SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) as cancelledBookings,
        SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completedBookings
      FROM bookings`,
    )
    .get() as {
    totalBookings: number;
    pendingEnquiries: number | null;
    confirmedBookings: number | null;
    cancelledBookings: number | null;
    completedBookings: number | null;
  };

  const openContactCount = db
    .prepare(`SELECT COUNT(*) as count FROM enquiries WHERE status != 'Resolved'`)
    .get() as { count: number };

  const recentBookings = (
    db
      .prepare('SELECT * FROM bookings ORDER BY created_at DESC LIMIT 6')
      .all() as unknown as RawBookingRow[]
  ).map(mapBooking);

  return {
    totalBookings: counts.totalBookings ?? 0,
    pendingEnquiries: counts.pendingEnquiries ?? 0,
    confirmedBookings: counts.confirmedBookings ?? 0,
    cancelledBookings: counts.cancelledBookings ?? 0,
    completedBookings: counts.completedBookings ?? 0,
    openContactMessages: openContactCount.count ?? 0,
    recentBookings,
  };
}

export function createEnquiry(input: {
  fullName: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
}): EnquiryRecord {
  const now = new Date().toISOString();
  const ref = `ENQ-${new Date().getUTCFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const result = db
    .prepare(
      `INSERT INTO enquiries (reference_code, full_name, email, phone, subject, message, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'New', ?)`,
    )
    .run(ref, input.fullName, input.email, input.phone, input.subject, input.message, now);

  return {
    id: Number(result.lastInsertRowid),
    referenceCode: ref,
    fullName: input.fullName,
    email: input.email,
    phone: input.phone,
    subject: input.subject,
    message: input.message,
    status: 'New',
    createdAt: now,
  };
}

export function listEnquiries(): EnquiryRecord[] {
  const rows = db
    .prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 200')
    .all() as Array<{
    id: number;
    reference_code: string;
    full_name: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    status: string;
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    referenceCode: r.reference_code,
    fullName: r.full_name,
    email: r.email,
    phone: r.phone,
    subject: r.subject,
    message: r.message,
    status: r.status as EnquiryStatus,
    createdAt: r.created_at,
  }));
}

export function updateEnquiryStatus(id: number, status: EnquiryStatus): EnquiryRecord | null {
  const result = db.prepare('UPDATE enquiries SET status = ? WHERE id = ?').run(status, id);
  if (result.changes === 0) return null;
  const row = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id) as {
    id: number;
    reference_code: string;
    full_name: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    status: string;
    created_at: string;
  };
  return {
    id: row.id,
    referenceCode: row.reference_code,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    status: row.status as EnquiryStatus,
    createdAt: row.created_at,
  };
}
