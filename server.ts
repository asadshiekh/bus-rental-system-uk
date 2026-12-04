import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { db, initializeDatabase } from './src/server/db.ts';
import {
  AuthenticatedAdminRequest,
  createRateLimiter,
  hashPassword,
  isAdminBootstrapped,
  requireAdmin,
  signAdminToken,
  verifyPassword,
} from './src/server/auth.ts';
import {
  dispatchBookingNotifications,
  dispatchContactNotifications,
} from './src/server/email.ts';
import {
  computeSubmissionHash,
  createBooking,
  createEnquiry,
  createFaq,
  deleteFaq,
  findRecentDuplicateBooking,
  getAdminOverviewStats,
  getDestinationBySlug,
  getServiceBySlug,
  listBookings,
  listDestinations,
  listEnquiries,
  listFaqs,
  listServices,
  listSiteContent,
  lookupBookingStatus,
  updateBookingStatus,
  updateDestination,
  updateEnquiryStatus,
  updateFaq,
  updateService,
  updateSiteContent,
} from './src/server/repository.ts';
import {
  adminAuthSchema,
  adminBookingUpdateSchema,
  adminDestinationUpdateSchema,
  adminEnquiryUpdateSchema,
  adminFaqSchema,
  adminServiceUpdateSchema,
  adminSiteContentSchema,
  bookingSubmissionSchema,
  cleanMultiline,
  cleanText,
  contactSubmissionSchema,
} from './src/server/validation.ts';

dotenv.config();

initializeDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);

// OWASP security headers (compatible with AI Studio iframe & Google Maps JS SDK)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self)');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://maps.gstatic.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://maps.googleapis.com https://maps.gstatic.com https://*.ggpht.com https://*.googleusercontent.com",
      "connect-src 'self' https://maps.googleapis.com https://routes.googleapis.com https://places.googleapis.com https://*.googleapis.com https://*.gstatic.com",
      "frame-src 'self' https://www.google.com",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; '),
  );
  next();
});

app.use(express.json({ limit: '256kb' }));

const publicSubmitLimiter = createRateLimiter({
  keyPrefix: 'public_submit',
  maxRequests: 15,
  windowMs: 15 * 60 * 1000,
  message: 'Too many requests from your connection. Please wait a few minutes and try again.',
});

const authLimiter = createRateLimiter({
  keyPrefix: 'admin_auth',
  maxRequests: 10,
  windowMs: 15 * 60 * 1000,
  message: 'Too many sign-in attempts. Please wait 15 minutes before retrying.',
});

function getBaseUrl(req: express.Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/$/, '');
  if (configured && configured !== 'MY_APP_URL') return configured;
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function verifyAntiSpam(input: {
  websiteUrl?: string;
  formLoadedAt: number;
  challengeAnswer: number;
  challengeExpected: number;
}): string | null {
  if (input.websiteUrl && input.websiteUrl.trim().length > 0) {
    return 'Automated submission detected.';
  }
  if (Date.now() - input.formLoadedAt < 1800) {
    return 'Please review your journey details before submitting.';
  }
  if (input.challengeAnswer !== input.challengeExpected) {
    return 'Verification check answer is incorrect. Please check the simple sum and try again.';
  }
  return null;
}

// ---------- Technical SEO: XML Sitemap & Robots.txt ----------
app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /api/',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n'),
  );
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const services = listServices(false);
  const destinations = listDestinations(false);
  const staticPaths = ['/', '/book', '/services', '/destinations', '/about', '/contact', '/faq'];

  const urls = [
    ...staticPaths.map((p) => ({ loc: `${baseUrl}${p}`, priority: p === '/' ? '1.0' : '0.8' })),
    ...services.map((s) => ({ loc: `${baseUrl}/services/${s.slug}`, priority: '0.8' })),
    ...destinations.map((d) => ({ loc: `${baseUrl}/destinations/${d.slug}`, priority: '0.8' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtmlAttr(u.loc)}</loc>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  res.type('application/xml').send(xml);
});

// ---------- Public Read Catalog ----------
app.get('/api/catalog', (_req, res) => {
  try {
    res.json({
      services: listServices(false),
      destinations: listDestinations(false),
      faqs: listFaqs(),
      siteContent: listSiteContent(),
    });
  } catch (err) {
    console.error('Failed to load catalog:', err);
    res.status(500).json({ error: 'Unable to load platform catalog.' });
  }
});

// ---------- Public Booking Quotation Submission ----------
app.post('/api/bookings', publicSubmitLimiter, async (req, res) => {
  const parsed = bookingSubmissionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid booking details provided.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const data = parsed.data;
  const spamError = verifyAntiSpam(data);
  if (spamError) {
    res.status(400).json({ error: spamError });
    return;
  }

  try {
    const cleanInput = {
      fullName: cleanText(data.fullName),
      email: cleanText(data.email).toLowerCase(),
      phoneCountryCode: cleanText(data.phoneCountryCode),
      phoneNumber: cleanText(data.phoneNumber),
      pickupLocation: cleanText(data.pickupLocation),
      destination: cleanText(data.destination),
      pickupDate: data.pickupDate,
      pickupTime: data.pickupTime,
      returnDate: data.returnDate ? data.returnDate : null,
      returnTime: data.returnTime ? data.returnTime : null,
      passengerCount: data.passengerCount,
      vehicleType: cleanText(data.vehicleType),
      journeyType: data.journeyType,
      additionalStops: data.additionalStops ? cleanMultiline(data.additionalStops) : null,
      luggageRequirements: cleanText(data.luggageRequirements),
      specialRequirements: data.specialRequirements ? cleanMultiline(data.specialRequirements) : null,
      additionalNotes: data.additionalNotes ? cleanMultiline(data.additionalNotes) : null,
      estimatedDistanceKm: data.estimatedDistanceKm ?? null,
      estimatedDurationMin: data.estimatedDurationMin ?? null,
    };

    const submissionHash = computeSubmissionHash({
      email: cleanInput.email,
      pickupLocation: cleanInput.pickupLocation,
      destination: cleanInput.destination,
      pickupDate: cleanInput.pickupDate,
      vehicleType: cleanInput.vehicleType,
    });

    const duplicate = findRecentDuplicateBooking(submissionHash);
    if (duplicate) {
      res.status(409).json({
        error: `A matching quotation request was already received in the last 10 minutes (Reference: ${duplicate.referenceCode}).`,
        referenceCode: duplicate.referenceCode,
      });
      return;
    }

    const booking = createBooking({ ...cleanInput, submissionHash });
    const emailStatus = await dispatchBookingNotifications(booking);

    res.status(201).json({
      referenceCode: booking.referenceCode,
      status: booking.status,
      pickupLocation: booking.pickupLocation,
      destination: booking.destination,
      pickupDate: booking.pickupDate,
      pickupTime: booking.pickupTime,
      passengerCount: booking.passengerCount,
      vehicleType: booking.vehicleType,
      journeyType: booking.journeyType,
      notifications: emailStatus,
    });
  } catch (err) {
    console.error('Booking creation failed:', err);
    res.status(500).json({ error: 'Unable to submit your quotation request right now.' });
  }
});

// Secure POST lookup so customer email/reference are never placed in URL query strings
app.post('/api/bookings/lookup', publicSubmitLimiter, (req, res) => {
  const ref = typeof req.body?.referenceCode === 'string' ? cleanText(req.body.referenceCode) : '';
  const email = typeof req.body?.email === 'string' ? cleanText(req.body.email) : '';
  if (ref.length < 6 || !email.includes('@')) {
    res.status(400).json({ error: 'Enter both your booking reference and email address.' });
    return;
  }

  const record = lookupBookingStatus(ref, email);
  if (!record) {
    res.status(404).json({ error: 'No matching quotation request found for those details.' });
    return;
  }
  res.json(record);
});

// ---------- Public Contact Enquiry ----------
app.post('/api/contact', publicSubmitLimiter, async (req, res) => {
  const parsed = contactSubmissionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Please check your enquiry fields.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const data = parsed.data;
  const spamError = verifyAntiSpam(data);
  if (spamError) {
    res.status(400).json({ error: spamError });
    return;
  }

  try {
    const enquiry = createEnquiry({
      fullName: cleanText(data.fullName),
      email: cleanText(data.email).toLowerCase(),
      phone: data.phone ? cleanText(data.phone) : null,
      subject: cleanText(data.subject),
      message: cleanMultiline(data.message),
    });

    const notifications = await dispatchContactNotifications(enquiry);
    res.status(201).json({
      referenceCode: enquiry.referenceCode,
      notifications,
    });
  } catch (err) {
    console.error('Contact enquiry failed:', err);
    res.status(500).json({ error: 'Unable to send your message right now.' });
  }
});

// ---------- Admin Auth Routes ----------
app.get('/api/admin/auth/status', (_req, res) => {
  const envPasscodeSet = Boolean((process.env.ADMIN_PASSCODE || '').trim());
  const accountCount = (
    db.prepare('SELECT COUNT(*) as count FROM admin_accounts').get() as { count: number }
  ).count;

  res.json({
    bootstrapped: isAdminBootstrapped(),
    envPasscodeConfigured: envPasscodeSet,
    hasStoredAccount: accountCount > 0,
  });
});

app.post('/api/admin/auth/bootstrap', authLimiter, (req, res) => {
  if (isAdminBootstrapped()) {
    res.status(403).json({ error: 'Admin account is already configured.' });
    return;
  }

  const parsed = adminAuthSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid credentials.' });
    return;
  }

  const email = cleanText(parsed.data.email).toLowerCase();
  const passwordHash = hashPassword(parsed.data.password);

  try {
    db.prepare(
      'INSERT INTO admin_accounts (email, password_hash, role, created_at) VALUES (?, ?, ?, ?)',
    ).run(email, passwordHash, 'admin', new Date().toISOString());

    const token = signAdminToken(email);
    res.status(201).json({ token, email, role: 'admin' });
  } catch (err) {
    console.error('Admin bootstrap failed:', err);
    res.status(500).json({ error: 'Unable to create initial administrator account.' });
  }
});

app.post('/api/admin/auth/login', authLimiter, (req, res) => {
  const parsed = adminAuthSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid email and password.' });
    return;
  }

  const email = cleanText(parsed.data.email).toLowerCase();
  const password = parsed.data.password;
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();

  if (envPasscode && password === envPasscode) {
    const token = signAdminToken(email);
    res.json({ token, email, role: 'admin' });
    return;
  }

  const account = db
    .prepare('SELECT email, password_hash FROM admin_accounts WHERE LOWER(email) = LOWER(?)')
    .get(email) as { email: string; password_hash: string } | undefined;

  if (!account || !verifyPassword(password, account.password_hash)) {
    res.status(401).json({ error: 'Invalid operator credentials.' });
    return;
  }

  const token = signAdminToken(account.email);
  res.json({ token, email: account.email, role: 'admin' });
});

app.get('/api/admin/auth/me', requireAdmin, (req: AuthenticatedAdminRequest, res) => {
  res.json({ email: req.admin?.email, role: req.admin?.role });
});

// ---------- Protected Admin Dashboard Routes ----------
app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  res.json(getAdminOverviewStats());
});

app.get('/api/admin/bookings', requireAdmin, (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : 'All';
  const search = typeof req.query.search === 'string' ? req.query.search : '';
  res.json({ bookings: listBookings({ status, search }) });
});

app.patch('/api/admin/bookings/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid booking identifier.' });
    return;
  }
  const parsed = adminBookingUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid status update.' });
    return;
  }
  const updated = updateBookingStatus(
    id,
    parsed.data.status,
    parsed.data.adminNotes ? cleanMultiline(parsed.data.adminNotes) : undefined,
  );
  if (!updated) {
    res.status(404).json({ error: 'Booking record not found.' });
    return;
  }
  res.json({ booking: updated });
});

app.get('/api/admin/enquiries', requireAdmin, (_req, res) => {
  res.json({ enquiries: listEnquiries() });
});

app.patch('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid enquiry identifier.' });
    return;
  }
  const parsed = adminEnquiryUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid enquiry status.' });
    return;
  }
  const updated = updateEnquiryStatus(id, parsed.data.status);
  if (!updated) {
    res.status(404).json({ error: 'Enquiry not found.' });
    return;
  }
  res.json({ enquiry: updated });
});

app.get('/api/admin/services', requireAdmin, (_req, res) => {
  res.json({ services: listServices(true) });
});

app.put('/api/admin/services/:slug', requireAdmin, (req, res) => {
  const slug = String(req.params.slug || '');
  const parsed = adminServiceUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid service fields.' });
    return;
  }
  const updated = updateService(slug, {
    title: cleanText(parsed.data.title),
    shortSummary: cleanText(parsed.data.shortSummary),
    capacityRange: cleanText(parsed.data.capacityRange),
    intro: cleanMultiline(parsed.data.intro),
    seoTitle: cleanText(parsed.data.seoTitle),
    seoDescription: cleanText(parsed.data.seoDescription),
    active: parsed.data.active,
  });
  if (!updated) {
    res.status(404).json({ error: 'Service not found.' });
    return;
  }
  res.json({ service: updated });
});

app.get('/api/admin/destinations', requireAdmin, (_req, res) => {
  res.json({ destinations: listDestinations(true) });
});

app.put('/api/admin/destinations/:slug', requireAdmin, (req, res) => {
  const slug = String(req.params.slug || '');
  const parsed = adminDestinationUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid destination fields.' });
    return;
  }
  const updated = updateDestination(slug, {
    name: cleanText(parsed.data.name),
    region: cleanText(parsed.data.region),
    tagline: cleanText(parsed.data.tagline),
    intro: cleanMultiline(parsed.data.intro),
    seoTitle: cleanText(parsed.data.seoTitle),
    seoDescription: cleanText(parsed.data.seoDescription),
    active: parsed.data.active,
  });
  if (!updated) {
    res.status(404).json({ error: 'Destination not found.' });
    return;
  }
  res.json({ destination: updated });
});

app.post('/api/admin/faqs', requireAdmin, (req, res) => {
  const parsed = adminFaqSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid FAQ input.' });
    return;
  }
  const faq = createFaq({
    category: cleanText(parsed.data.category),
    question: cleanText(parsed.data.question),
    answer: cleanMultiline(parsed.data.answer),
    sortOrder: parsed.data.sortOrder,
  });
  res.status(201).json({ faq });
});

app.put('/api/admin/faqs/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const parsed = adminFaqSchema.safeParse(req.body);
  if (!Number.isInteger(id) || !parsed.success) {
    res.status(400).json({ error: 'Invalid FAQ update.' });
    return;
  }
  const faq = updateFaq(id, {
    category: cleanText(parsed.data.category),
    question: cleanText(parsed.data.question),
    answer: cleanMultiline(parsed.data.answer),
    sortOrder: parsed.data.sortOrder,
  });
  if (!faq) {
    res.status(404).json({ error: 'FAQ not found.' });
    return;
  }
  res.json({ faq });
});

app.delete('/api/admin/faqs/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: 'Invalid FAQ identifier.' });
    return;
  }
  const deleted = deleteFaq(id);
  if (!deleted) {
    res.status(404).json({ error: 'FAQ not found.' });
    return;
  }
  res.json({ deleted: true });
});

app.put('/api/admin/content/:key', requireAdmin, (req, res) => {
  const key = String(req.params.key || '');
  const parsed = adminSiteContentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid content value.' });
    return;
  }
  const updated = updateSiteContent(key, cleanMultiline(parsed.data.value));
  if (!updated) {
    res.status(404).json({ error: 'Content block not found.' });
    return;
  }
  res.json({ item: updated });
});

// ---------- Dynamic Route Metadata Resolution for SSR/Crawler HTML ----------
function resolveRouteMeta(reqPath: string, baseUrl: string) {
  const cleanPath = reqPath.split('?')[0] || '/';
  let title = 'Albion Coachways | UK Bus & Coach Hire Quotation Platform';
  let description =
    'Private coach hire, minibus rental, airport transfers, corporate transport, and school trip charter across the United Kingdom and Europe.';
  let robots = 'index, follow';

  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.replace('/services/', '').replace(/\/$/, '');
    const service = getServiceBySlug(slug);
    if (service) {
      title = service.seoTitle;
      description = service.seoDescription;
    }
  } else if (cleanPath.startsWith('/destinations/')) {
    const slug = cleanPath.replace('/destinations/', '').replace(/\/$/, '');
    const dest = getDestinationBySlug(slug);
    if (dest) {
      title = dest.seoTitle;
      description = dest.seoDescription;
    }
  } else if (cleanPath === '/services') {
    title = 'UK Bus & Coach Rental Services | Albion Coachways';
    description =
      'Explore coach hire, minibus hire, airport transfers, corporate transport, school trips, wedding transport, and sightseeing tours across the UK.';
  } else if (cleanPath === '/destinations') {
    title = 'UK Destinations | Coach & Bus Hire Across 15 Major Cities';
    description =
      'Hire private coaches and minibuses in London, Manchester, Birmingham, Edinburgh, Glasgow, Liverpool, Oxford, Cambridge, York, and more.';
  } else if (cleanPath === '/book') {
    title = 'Request a Coach Hire Quotation | Albion Coachways UK';
    description =
      'Submit your UK bus or coach hire itinerary, passenger count, and luggage requirements to receive a tailored written quotation.';
  } else if (cleanPath === '/about') {
    title = 'About Albion Coachways | UK Group Transport Specialists';
    description =
      'Learn about Albion Coachways, our PSV safety standards, vetted UK coach operators, and customer-focused dispatch team.';
  } else if (cleanPath === '/contact') {
    title = 'Contact Our UK Operations Desk | Albion Coachways';
    description =
      'Speak with Albion Coachways for bespoke UK and European group transport quotations, corporate accounts, and itinerary support.';
  } else if (cleanPath === '/faq') {
    title = 'Bus & Coach Hire FAQs | Booking, Pricing & UK Travel';
    description =
      'Answers to common questions about hiring a bus, minibus, or coach in the UK, quotation turnaround, ULEZ compliance, and cancellations.';
  } else if (cleanPath.startsWith('/admin')) {
    title = 'Operations Admin Portal | Albion Coachways';
    description = 'Protected administration portal for managing bookings and content.';
    robots = 'noindex, nofollow';
  }

  return {
    title,
    description,
    canonical: `${baseUrl}${cleanPath === '/' ? '' : cleanPath}`,
    robots,
  };
}

function injectHtmlMetadata(html: string, req: express.Request): string {
  const meta = resolveRouteMeta(req.originalUrl || req.path, getBaseUrl(req));
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    )
    .replace(
      '</head>',
      `  <meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />\n    <link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />\n  </head>`,
    );
}

async function startServer() {
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(process.cwd(), 'index.html');
        const template = fs.readFileSync(templatePath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(injectHtmlMetadata(transformed, req));
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      const indexHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
      res.status(200).set({ 'Content-Type': 'text/html' }).end(injectHtmlMetadata(indexHtml, req));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Albion Coachways server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
