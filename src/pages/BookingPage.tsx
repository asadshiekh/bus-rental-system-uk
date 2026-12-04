import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Info, Search, ShieldCheck } from 'lucide-react';
import { FLEET_CATEGORIES } from '../data/seedContent.ts';
import { LocationAutocompleteInput } from '../components/maps/LocationAutocompleteInput.tsx';
import { RoutePreviewMap, type RouteMetrics } from '../components/maps/RoutePreviewMap.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';
import type { BookingStatus, JourneyType } from '../types/platform.ts';

interface BookingPrefillState {
  prefill?: {
    pickupLocation?: string;
    pickupCoords?: { lat: number; lng: number } | null;
    destination?: string;
    destinationCoords?: { lat: number; lng: number } | null;
    pickupDate?: string;
    returnDate?: string;
    passengerCount?: number;
    vehicleType?: string;
    journeyType?: JourneyType;
    specialRequirements?: string;
  };
}

interface BookingSuccessResponse {
  referenceCode: string;
  status: BookingStatus;
  pickupLocation: string;
  destination: string;
  pickupDate: string;
  pickupTime: string;
  passengerCount: number;
  vehicleType: string;
  journeyType: JourneyType;
  notifications: {
    customerEmailSent: boolean;
    adminEmailSent: boolean;
    providerConfigured: boolean;
  };
}

const COUNTRY_CODES = [
  { code: '+44', label: 'UK (+44)' },
  { code: '+1', label: 'US / Canada (+1)' },
  { code: '+353', label: 'Ireland (+353)' },
  { code: '+33', label: 'France (+33)' },
  { code: '+49', label: 'Germany (+49)' },
  { code: '+31', label: 'Netherlands (+31)' },
  { code: '+34', label: 'Spain (+34)' },
  { code: '+39', label: 'Italy (+39)' },
  { code: '+61', label: 'Australia (+61)' },
];

const LUGGAGE_OPTIONS = [
  'Hand luggage only (backpacks / briefcases)',
  'Standard suitcases (1 medium bag per passenger)',
  'Large international holiday luggage (1–2 large cases per passenger)',
  'Oversized / specialist gear (golf bags, instruments, wheelchairs, AV cases)',
];

export function BookingPage({ mapsEnabled }: { mapsEnabled: boolean }) {
  const location = useLocation();
  const prefill = (location.state as BookingPrefillState | null)?.prefill;

  const todayIso = new Date().toISOString().split('T')[0];
  const formLoadedAtRef = useRef<number>(Date.now());

  const [challengeNums] = useState(() => {
    const a = 3 + Math.floor(Math.random() * 6);
    const b = 2 + Math.floor(Math.random() * 7);
    return { a, b, expected: a + b };
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCountryCode, setPhoneCountryCode] = useState('+44');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [pickupLocation, setPickupLocation] = useState(prefill?.pickupLocation || '');
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(
    prefill?.pickupCoords ?? null,
  );
  const [destination, setDestination] = useState(prefill?.destination || '');
  const [destinationCoords, setDestinationCoords] = useState<{ lat: number; lng: number } | null>(
    prefill?.destinationCoords ?? null,
  );
  const [pickupDate, setPickupDate] = useState(prefill?.pickupDate || '');
  const [pickupTime, setPickupTime] = useState('09:00');
  const [returnDate, setReturnDate] = useState(prefill?.returnDate || '');
  const [returnTime, setReturnTime] = useState('17:30');
  const [passengerCount, setPassengerCount] = useState(String(prefill?.passengerCount || 24));
  const [vehicleType, setVehicleType] = useState(
    prefill?.vehicleType || FLEET_CATEGORIES[2].id,
  );
  const [journeyType, setJourneyType] = useState<JourneyType>(
    prefill?.journeyType || (prefill?.returnDate ? 'return' : 'one-way'),
  );
  const [additionalStops, setAdditionalStops] = useState('');
  const [luggageRequirements, setLuggageRequirements] = useState(LUGGAGE_OPTIONS[1]);
  const [specialRequirements, setSpecialRequirements] = useState(prefill?.specialRequirements || '');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot
  const [challengeAnswer, setChallengeAnswer] = useState('');

  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successResult, setSuccessResult] = useState<BookingSuccessResponse | null>(null);

  // Quote status lookup state (uses POST so PII is never placed in URLs)
  const [lookupRef, setLookupRef] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<{
    referenceCode: string;
    status: BookingStatus;
    pickupLocation: string;
    destination: string;
    pickupDate: string;
    pickupTime: string;
    vehicleType: string;
    passengerCount: number;
    createdAt: string;
  } | null>(null);

  const intermediateList = useMemo(
    () =>
      additionalStops
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 3)
        .slice(0, 5),
    [additionalStops],
  );

  useEffect(() => {
    if (journeyType === 'one-way') {
      setReturnDate('');
    }
  }, [journeyType]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setFieldErrors({});

    if (journeyType === 'return' && !returnDate) {
      setSubmitError('Please select a return date for your return journey.');
      return;
    }
    if (journeyType === 'multi-stop' && additionalStops.trim().length < 3) {
      setSubmitError('Please list your planned additional stops for a multi-stop journey.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phoneCountryCode,
          phoneNumber,
          pickupLocation,
          destination,
          pickupDate,
          pickupTime,
          returnDate: journeyType === 'one-way' ? '' : returnDate,
          returnTime: journeyType === 'one-way' ? '' : returnTime,
          passengerCount: Number(passengerCount),
          vehicleType,
          journeyType,
          additionalStops,
          luggageRequirements,
          specialRequirements,
          additionalNotes,
          estimatedDistanceKm: routeMetrics?.distanceKm ?? null,
          estimatedDurationMin: routeMetrics?.durationMin ?? null,
          websiteUrl,
          formLoadedAt: formLoadedAtRef.current,
          challengeAnswer: Number(challengeAnswer),
          challengeExpected: challengeNums.expected,
        }),
      });

      const body = await res.json();
      if (!res.ok) {
        setSubmitError(body.error || 'Please review the highlighted fields and try again.');
        if (body.fieldErrors) setFieldErrors(body.fieldErrors);
        return;
      }

      setSuccessResult(body as BookingSuccessResponse);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError('Network error while submitting your quotation request. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await fetch('/api/bookings/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referenceCode: lookupRef, email: lookupEmail }),
      });
      const body = await res.json();
      if (!res.ok) {
        setLookupError(body.error || 'No matching quotation request found.');
        return;
      }
      setLookupResult(body);
    } catch {
      setLookupError('Unable to check quotation status right now.');
    } finally {
      setLookupLoading(false);
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      { '@type': 'ListItem', position: 2, name: 'Request a Quote', item: `${window.location.origin}/book` },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="Request a Coach Hire Quotation | Albion Coachways UK"
        description="Submit your UK bus or coach hire itinerary, passenger count, and luggage requirements to receive a tailored written quotation."
        canonicalPath="/book"
        structuredData={[breadcrumbSchema]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Get Your Free Quote' }]} />

      {successResult ? (
        <section className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-emerald-700 tracking-wide">
                Quotation Request Logged
              </p>
              <h1 className="font-display text-3xl font-bold text-slate-900 mt-1">
                Reference: <span className="font-mono">{successResult.referenceCode}</span>
              </h1>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Your request is currently marked <strong className="text-slate-900">{successResult.status}</strong>. Because coach availability and routing depend on UK driver hours, terminal access, and local depot schedules, our operations team reviews every itinerary individually before sending a formal written quotation.
              </p>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm">
            <div>
              <dt className="text-xs text-slate-500">Pickup Location</dt>
              <dd className="font-semibold text-slate-900 mt-0.5">{successResult.pickupLocation}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Destination</dt>
              <dd className="font-semibold text-slate-900 mt-0.5">{successResult.destination}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Pickup Date &amp; Time</dt>
              <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                {successResult.pickupDate} at {successResult.pickupTime}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Passengers &amp; Coach Type</dt>
              <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                {successResult.passengerCount} passengers · {successResult.vehicleType}
              </dd>
            </div>
          </dl>

          <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 leading-relaxed">
            {successResult.notifications.providerConfigured
              ? successResult.notifications.customerEmailSent
                ? 'A confirmation copy of your quotation request has been emailed to your inbox.'
                : 'Your request was saved in our dispatch system; email delivery encountered a temporary delay.'
              : 'Your request is saved in our dispatch system. Live email dispatch requires RESEND_API_KEY configuration in server environment variables.'}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setSuccessResult(null)}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              Submit Another Request
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Booking Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="mb-8 pb-6 border-b border-slate-200">
              <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
                Bespoke Quotation Request
              </p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Request a UK Bus or Coach Hire Quote
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                No payment is taken at this stage. Receive a tailored, itemised quotation reviewed by our UK dispatch desk.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Contact Details */}
              <fieldset className="space-y-4">
                <legend className="font-display text-base font-bold text-slate-900 mb-1">
                  01. Organiser Contact Details
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                    {fieldErrors.fullName?.[0] && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organisation.co.uk"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                    {fieldErrors.email?.[0] && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="countryCode" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Country Code <span className="text-blue-700">*</span>
                    </label>
                    <select
                      id="countryCode"
                      value={phoneCountryCode}
                      onChange={(e) => setPhoneCountryCode(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="phoneNumber" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Telephone Number <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. 07700 900123"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 tabular-nums"
                    />
                    {fieldErrors.phoneNumber?.[0] && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.phoneNumber[0]}</p>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* Journey Details */}
              <fieldset className="space-y-4 pt-4 border-t border-slate-200">
                <legend className="font-display text-base font-bold text-slate-900 mb-1">
                  02. Route &amp; Schedule
                </legend>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    Journey Type <span className="text-blue-700">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-lg">
                    {(
                      [
                        { id: 'one-way', label: 'One-way' },
                        { id: 'return', label: 'Return' },
                        { id: 'multi-stop', label: 'Multi-stop' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setJourneyType(opt.id)}
                        className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                          journeyType === opt.id
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <LocationAutocompleteInput
                    label="Pickup Location"
                    value={pickupLocation}
                    placeholder="Address, postcode, airport, or UK city"
                    required
                    errorText={fieldErrors.pickupLocation?.[0]}
                    onChange={(val, coords) => {
                      setPickupLocation(val);
                      setPickupCoords(coords ?? null);
                    }}
                  />

                  <LocationAutocompleteInput
                    label="Destination"
                    value={destination}
                    placeholder="Destination venue, hotel, or UK city"
                    required
                    errorText={fieldErrors.destination?.[0]}
                    onChange={(val, coords) => {
                      setDestination(val);
                      setDestinationCoords(coords ?? null);
                    }}
                  />
                </div>

                {(journeyType === 'multi-stop' || additionalStops.length > 0) && (
                  <div>
                    <label htmlFor="additionalStops" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Additional Stops {journeyType === 'multi-stop' && <span className="text-blue-700">*</span>}
                    </label>
                    <textarea
                      id="additionalStops"
                      rows={2}
                      value={additionalStops}
                      onChange={(e) => setAdditionalStops(e.target.value)}
                      placeholder="List intermediate pickup points or touring waypoints (one per line or comma-separated)"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                    {fieldErrors.additionalStops?.[0] && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.additionalStops[0]}</p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="pickupDate" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Pickup Date <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="pickupDate"
                      type="date"
                      required
                      min={todayIso}
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="pickupTime" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Pickup Time <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="pickupTime"
                      type="time"
                      required
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    />
                  </div>

                  {journeyType !== 'one-way' && (
                    <>
                      <div>
                        <label htmlFor="returnDate" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Return Date {journeyType === 'return' && <span className="text-blue-700">*</span>}
                        </label>
                        <input
                          id="returnDate"
                          type="date"
                          min={pickupDate || todayIso}
                          required={journeyType === 'return'}
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                        />
                      </div>
                      <div>
                        <label htmlFor="returnTime" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Return Time
                        </label>
                        <input
                          id="returnTime"
                          type="time"
                          value={returnTime}
                          onChange={(e) => setReturnTime(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                        />
                      </div>
                    </>
                  )}
                </div>
              </fieldset>

              {/* Vehicle & Requirements */}
              <fieldset className="space-y-4 pt-4 border-t border-slate-200">
                <legend className="font-display text-base font-bold text-slate-900 mb-1">
                  03. Vehicle Capacity &amp; Luggage
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="passengerCount" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Passenger Count <span className="text-blue-700">*</span>
                    </label>
                    <input
                      id="passengerCount"
                      type="number"
                      required
                      min={1}
                      max={500}
                      value={passengerCount}
                      onChange={(e) => setPassengerCount(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 tabular-nums"
                    />
                  </div>

                  <div>
                    <label htmlFor="vehicleType" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Bus or Coach Type <span className="text-blue-700">*</span>
                    </label>
                    <select
                      id="vehicleType"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                    >
                      {FLEET_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.id}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="luggage" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Luggage Requirements <span className="text-blue-700">*</span>
                  </label>
                  <select
                    id="luggage"
                    value={luggageRequirements}
                    onChange={(e) => setLuggageRequirements(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  >
                    {LUGGAGE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="specialReq" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Special Requirements (Accessibility, Flight Number, DBS Driver, Onboard WC)
                  </label>
                  <input
                    id="specialReq"
                    type="text"
                    value={specialRequirements}
                    onChange={(e) => setSpecialRequirements(e.target.value)}
                    placeholder="e.g. Flight BA112 arrival, 1 wheelchair ramp required"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="additionalNotes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Itinerary Notes
                  </label>
                  <textarea
                    id="additionalNotes"
                    rows={3}
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    placeholder="Share timing flexibility, waiting windows, hotel drop-offs, or invoicing details..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
              </fieldset>

              {/* Honeypot + Human Verification */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="websiteUrl">Leave this field blank</label>
                <input
                  id="websiteUrl"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <label htmlFor="challenge" className="block text-xs font-semibold text-slate-800">
                    Spam Protection Check: What is {challengeNums.a} + {challengeNums.b}?{' '}
                    <span className="text-blue-700">*</span>
                  </label>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Confirms this quotation request is submitted by a human organiser.
                  </p>
                </div>
                <input
                  id="challenge"
                  type="number"
                  required
                  value={challengeAnswer}
                  onChange={(e) => setChallengeAnswer(e.target.value)}
                  placeholder="Answer"
                  className="w-28 px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 tabular-nums"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 rounded-lg transition-colors"
              >
                {submitting ? 'Submitting Quotation Request...' : 'Submit Quotation Request'}
              </button>
            </form>
          </div>

          {/* Sidebar: Live Route Map Preview + Quote Status Lookup */}
          <aside className="lg:col-span-5 space-y-6">
            {mapsEnabled && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
                  Interactive Route Preview
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                  Enter pickup and destination above to preview the UK road corridor and estimated distance.
                </p>

                <RoutePreviewMap
                  pickupLabel={pickupLocation}
                  destinationLabel={destination}
                  pickupCoords={pickupCoords}
                  destinationCoords={destinationCoords}
                  intermediates={intermediateList}
                  onRouteMetrics={setRouteMetrics}
                />

                {routeMetrics && (
                  <div className="mt-4 grid grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs">
                    <div>
                      <span className="text-slate-500 block">Estimated Road Distance</span>
                      <span className="font-mono font-semibold text-slate-900 text-sm tabular-nums">
                        {routeMetrics.distanceKm} km ({Math.round(routeMetrics.distanceKm * 0.621371)} mi)
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Car Drive Reference</span>
                      <span className="font-mono font-semibold text-slate-900 text-sm tabular-nums">
                        {Math.floor(routeMetrics.durationMin / 60)}h {routeMetrics.durationMin % 60}m
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="bg-slate-900 text-slate-100 rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
                Quotation Review Guarantee
              </h2>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                We do not display simulated prices or unverified availability. Every submission is assigned a unique reference number and checked for driver hours, vehicle luggage bay fit, and Clean Air Zone rules before we quote.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-800 flex items-start gap-2.5 text-xs text-slate-400">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Your contact details are transmitted securely and never placed inside page URLs.
                </span>
              </div>
            </div>

            {/* Check Existing Quote Status */}
            <div id="lookup" className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
                Track Existing Quotation Status
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Enter your booking reference and the email address used on your request.
              </p>

              <form onSubmit={handleLookup} className="space-y-3">
                <div>
                  <label htmlFor="lookupRef" className="block text-xs font-semibold text-slate-700 mb-1">
                    Booking Reference
                  </label>
                  <input
                    id="lookupRef"
                    type="text"
                    required
                    value={lookupRef}
                    onChange={(e) => setLookupRef(e.target.value)}
                    placeholder="e.g. ACW-2026-8F4K2"
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="lookupEmail" className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    id="lookupEmail"
                    type="email"
                    required
                    value={lookupEmail}
                    onChange={(e) => setLookupEmail(e.target.value)}
                    placeholder="name@organisation.co.uk"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  {lookupLoading ? 'Checking...' : 'Check Request Status'}
                </button>
              </form>

              {lookupError && <p className="mt-3 text-xs text-red-600">{lookupError}</p>}

              {lookupResult && (
                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-semibold text-slate-900">
                      {lookupResult.referenceCode}
                    </span>
                    <span className="font-semibold text-blue-700">{lookupResult.status}</span>
                  </div>
                  <p className="text-slate-700">
                    {lookupResult.pickupLocation} → {lookupResult.destination}
                  </p>
                  <p className="text-slate-500 tabular-nums">
                    {lookupResult.pickupDate} at {lookupResult.pickupTime} · {lookupResult.passengerCount} pax
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
