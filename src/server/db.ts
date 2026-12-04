import fs from 'fs';
import path from 'path';
import { DatabaseSync } from 'node:sqlite';
import {
  INITIAL_DESTINATIONS,
  INITIAL_FAQS,
  INITIAL_SERVICES,
  INITIAL_SITE_CONTENT,
} from '../data/seedContent.ts';

const dbPath = process.env.DATABASE_PATH
  ? path.resolve(process.cwd(), process.env.DATABASE_PATH)
  : path.resolve(process.cwd(), 'data', 'albion_coachways.db');

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function initializeDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone_country_code TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      pickup_location TEXT NOT NULL,
      destination TEXT NOT NULL,
      pickup_date TEXT NOT NULL,
      pickup_time TEXT NOT NULL,
      return_date TEXT,
      return_time TEXT,
      passenger_count INTEGER NOT NULL,
      vehicle_type TEXT NOT NULL,
      journey_type TEXT NOT NULL,
      additional_stops TEXT,
      luggage_requirements TEXT NOT NULL,
      special_requirements TEXT,
      additional_notes TEXT,
      estimated_distance_km REAL,
      estimated_duration_min INTEGER,
      status TEXT NOT NULL DEFAULT 'Pending',
      admin_notes TEXT,
      submission_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
    CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_bookings_hash ON bookings(submission_hash);

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      short_summary TEXT NOT NULL,
      capacity_range TEXT NOT NULL,
      intro TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      ideal_for_json TEXT NOT NULL,
      faqs_json TEXT NOT NULL,
      related_slugs_json TEXT NOT NULL,
      seo_title TEXT NOT NULL,
      seo_description TEXT NOT NULL,
      image_url TEXT,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS destinations (
      slug TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      region TEXT NOT NULL,
      tagline TEXT NOT NULL,
      intro TEXT NOT NULL,
      attractions_json TEXT NOT NULL,
      services_available_json TEXT NOT NULL,
      popular_routes_json TEXT NOT NULL,
      faqs_json TEXT NOT NULL,
      seo_title TEXT NOT NULL,
      seo_description TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      image_url TEXT,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_content (
      key TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_accounts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL
    );
  `);

  seedInitialCatalog();
}

function seedInitialCatalog(): void {
  const serviceCount = db.prepare('SELECT COUNT(*) as count FROM services').get() as { count: number };
  if (serviceCount.count === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (
        slug, title, short_summary, capacity_range, intro,
        highlights_json, ideal_for_json, faqs_json, related_slugs_json,
        seo_title, seo_description, image_url, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of INITIAL_SERVICES) {
      insertService.run(
        s.slug,
        s.title,
        s.shortSummary,
        s.capacityRange,
        s.intro,
        JSON.stringify(s.highlights),
        JSON.stringify(s.idealFor),
        JSON.stringify(s.faqs),
        JSON.stringify(s.relatedSlugs),
        s.seoTitle,
        s.seoDescription,
        s.imageUrl,
        s.active ? 1 : 0,
      );
    }
  }

  const destCount = db.prepare('SELECT COUNT(*) as count FROM destinations').get() as { count: number };
  if (destCount.count === 0) {
    const insertDest = db.prepare(`
      INSERT INTO destinations (
        slug, name, region, tagline, intro,
        attractions_json, services_available_json, popular_routes_json, faqs_json,
        seo_title, seo_description, lat, lng, image_url, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const d of INITIAL_DESTINATIONS) {
      insertDest.run(
        d.slug,
        d.name,
        d.region,
        d.tagline,
        d.intro,
        JSON.stringify(d.attractions),
        JSON.stringify(d.servicesAvailable),
        JSON.stringify(d.popularRoutes),
        JSON.stringify(d.faqs),
        d.seoTitle,
        d.seoDescription,
        d.lat,
        d.lng,
        d.imageUrl,
        d.active ? 1 : 0,
      );
    }
  }

  const faqCount = db.prepare('SELECT COUNT(*) as count FROM faqs').get() as { count: number };
  if (faqCount.count === 0) {
    const insertFaq = db.prepare(
      'INSERT INTO faqs (category, question, answer, sort_order) VALUES (?, ?, ?, ?)',
    );
    for (const f of INITIAL_FAQS) {
      insertFaq.run(f.category, f.question, f.answer, f.sortOrder);
    }
  }

  const contentCount = db.prepare('SELECT COUNT(*) as count FROM site_content').get() as { count: number };
  if (contentCount.count === 0) {
    const insertContent = db.prepare(
      'INSERT INTO site_content (key, label, value, updated_at) VALUES (?, ?, ?, ?)',
    );
    for (const item of INITIAL_SITE_CONTENT) {
      insertContent.run(item.key, item.label, item.value, item.updatedAt);
    }
  }
}
