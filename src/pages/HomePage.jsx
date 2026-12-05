import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, ChevronDown, MapPin, ShieldCheck, Users } from 'lucide-react';
import { FLEET_CATEGORIES, GENERATED_IMAGES } from '../content/seedContent.js';
import { usePlatformCatalog } from '../context/PlatformContext.jsx';
import { LocationAutocompleteInput } from '../components/maps/LocationAutocompleteInput.jsx';
import { SafeImage } from '../components/common/SafeImage.jsx';
import { SEOHead } from '../components/seo/SEOHead.jsx';

export function HomePage() {
  const navigate = useNavigate();
  const { services, destinations, articles, faqs, siteContent } = usePlatformCatalog();

  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupCoords, setPickupCoords] = useState(null);
  const [destination, setDestination] = useState('');
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengerCount, setPassengerCount] = useState('24');
  const [vehicleType, setVehicleType] = useState(FLEET_CATEGORIES[2].id);
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id ?? null);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    navigate('/book', {
      state: {
        prefill: {
          pickupLocation,
          pickupCoords,
          destination,
          destinationCoords,
          pickupDate,
          returnDate,
          passengerCount: Number(passengerCount) || 16,
          vehicleType,
          journeyType: returnDate ? 'return' : 'one-way',
        },
      },
    });
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Albion Coachways',
    url: window.location.origin,
    description:
      'UK private bus, minibus, and executive coach hire quotation platform serving the United Kingdom, Europe, and international group organisers.',
    areaServed: ['United Kingdom', 'Europe', 'United States'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: siteContent.support_email || 'bookings@albioncoachways.co.uk',
      availableLanguage: ['English'],
    },
  };

  return (
    <>
      <SEOHead
        title="Albion Coachways | UK Bus & Coach Hire Quotation Platform"
        description="Book private coach hire, minibus rental, airport transfers, corporate transport, and school trip charter across the United Kingdom and Europe."
        canonicalPath="/"
        structuredData={[organizationSchema]}
      />

      {/* Hero Split Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-blue-700 tracking-wide mb-3">
                United Kingdom &amp; European Group Travel
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                {siteContent.hero_headline || 'Private Bus & Coach Hire Across the United Kingdom'}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {siteContent.hero_subheadline ||
                  'Coordinated executive coaches, minibuses, airport transfers, and group touring for UK businesses, schools, and international visitors.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#quote-search"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Get Your Free Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Explore UK Destinations
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span>PSV-Licensed UK Operators</span>
                <span aria-hidden="true">·</span>
                <span>London ULEZ &amp; CAZ Compliant</span>
                <span aria-hidden="true">·</span>
                <span>Written Quotations Reviewed by Dispatch</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={GENERATED_IMAGES.heroCoach}
                  alt="Modern white and navy executive touring coach travelling along a scenic British motorway"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Primary Booking Search Form Strip */}
          <div
            id="quote-search"
            className="mt-10 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Plan Your Journey &amp; Request a Quotation
                </h2>
                <p className="text-xs text-slate-500">
                  Every request receives a dedicated dispatch review before pricing and availability confirmation.
                </p>
              </div>
              <Link
                to="/book#lookup"
                className="text-xs font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Already have a reference? Check quote status
              </Link>
            </div>

            <form onSubmit={handleQuickSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
              <div className="lg:col-span-1">
                <LocationAutocompleteInput
                  label="Pickup Location"
                  value={pickupLocation}
                  placeholder="e.g. London Victoria"
                  required
                  onChange={(val, coords) => {
                    setPickupLocation(val);
                    setPickupCoords(coords ?? null);
                  }}
                />
              </div>

              <div className="lg:col-span-1">
                <LocationAutocompleteInput
                  label="Destination"
                  value={destination}
                  placeholder="e.g. Manchester Central"
                  required
                  onChange={(val, coords) => {
                    setDestination(val);
                    setDestinationCoords(coords ?? null);
                  }}
                />
              </div>

              <div>
                <label htmlFor="hero-pickup-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Journey Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    id="hero-pickup-date"
                    type="date"
                    min={todayIso}
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hero-return-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Return Date (Optional)
                </label>
                <input
                  id="hero-return-date"
                  type="date"
                  min={pickupDate || todayIso}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-1">
                <div>
                  <label htmlFor="hero-passengers" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Passengers
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="hero-passengers"
                      type="number"
                      min={1}
                      max={500}
                      value={passengerCount}
                      onChange={(e) => setPassengerCount(e.target.value)}
                      className="w-full pl-8 pr-2 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="hero-vehicle" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Coach Type
                  </label>
                  <select
                    id="hero-vehicle"
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className="w-full px-2.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
                  >
                    {FLEET_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  Search Buses &amp; Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Fleet Categories Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">Vehicle Specifications</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Find the Right Bus or Coach for Your Group
            </h2>
          </div>
          <Link
            to="/book"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            Request custom fleet allocation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FLEET_CATEGORIES.slice(0, 3).map((fleet) => (
            <article
              key={fleet.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <SafeImage
                    src={fleet.imageUrl}
                    alt={`${fleet.name} available for UK coach hire`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs text-slate-500 flex items-center gap-2 mb-2 tabular-nums">
                    <span>{fleet.seatRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fleet.luggageNote}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">{fleet.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{fleet.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {fleet.amenities.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <Link
                  to="/book"
                  state={{ prefill: { vehicleType: fleet.id } }}
                  className="inline-flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Request Quote for {fleet.name}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Popular UK Destinations */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">Nationwide Coverage</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Popular UK Coach Hire Destinations
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Dedicated city guides, coach set-down guidance, and regional routes across England, Scotland, and Wales.
              </p>
            </div>
            <Link
              to="/destinations"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              View all {destinations.length} UK cities
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {destinations.slice(0, 8).map((city) => (
              <Link
                key={city.slug}
                to={`/destinations/${city.slug}`}
                className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-5 transition-all"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <span>{city.region}</span>
                  <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 transition-colors" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  Coach Hire {city.name}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {city.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bus Rental Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">Tailored Group Transport</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Featured Bus &amp; Coach Rental Services
            </h2>
          </div>
          <Link
            to="/services"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            Explore all {services.length} services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, index) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3 tabular-nums">
                  <span>0{index + 1}. Service</span>
                  <span>{service.capacityRange}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.shortSummary}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                Read service details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us & How It Works */}
      <section className="bg-slate-900 text-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-blue-400 tracking-wide mb-2">Why Choose Us</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Built for Real-World UK Group Logistics
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Group transport goes wrong when itineraries ignore driver hours, city coach bay rules, or airport baggage volume. Every quotation request is vetted by operations planners before confirmation.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  {
                    title: 'Vetted PSV-Licensed Fleet Partners',
                    desc: 'Vehicles operate under UK Driver and Vehicle Standards Agency (DVSA) maintenance schedules with seatbelts on all seats.',
                  },
                  {
                    title: 'Transparent Quotation Workflow',
                    desc: 'No invented instant estimates—written quotes itemise motorway tolls, Clean Air Zone fees, and driver rest compliance.',
                  },
                  {
                    title: 'UK, European & International Planners',
                    desc: 'Serving UK families, schools, and corporates alongside European and US tour operators booking inbound British trips.',
                  },
                ].map((item) => (
                  <div key={item.title} className="border-t border-slate-800 pt-4">
                    <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold text-blue-400 tracking-wide mb-2">How It Works</p>
              <h2 className="font-display text-2xl font-bold text-white mb-6">
                Four Clear Steps from Enquiry to Departure
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    step: '01. Submit Itinerary',
                    body: 'Enter pickup, destination, dates, passenger count, and luggage needs using our quotation form.',
                  },
                  {
                    step: '02. Route & Fleet Review',
                    body: 'Our UK dispatch desk checks vehicle availability, coach bays, Clean Air Zones, and driver hours.',
                  },
                  {
                    step: '03. Receive Written Quote',
                    body: 'We email an itemised quotation matched to your reference number with clear terms and vehicle spec.',
                  },
                  {
                    step: '04. Confirm & Travel',
                    body: 'Approve your quotation to lock in the charter, then receive driver and vehicle details ahead of travel.',
                  },
                ].map((item) => (
                  <div key={item.step} className="bg-slate-900/70 border border-slate-700/60 rounded-xl p-5">
                    <h3 className="font-display text-base font-semibold text-white">{item.step}</h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Planning a multi-stop UK tour or corporate roadshow?
                </p>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Book Your Coach
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials & Proof Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
                Client Feedback Framework
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Customer Testimonials
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Placeholder layout ready for verified client reviews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                segment: 'Corporate & Exhibition Travel',
                placeholderTitle: 'Verified Corporate Client Review Slot',
                note: 'Reserved for genuine post-charter feedback from UK conference organisers and corporate travel coordinators once published.',
              },
              {
                segment: 'Schools & Universities',
                placeholderTitle: 'Verified Educational Visit Review Slot',
                note: 'Reserved for verified feedback from UK school trip leaders, academies, and university student societies.',
              },
              {
                segment: 'Inbound & Private Group Tours',
                placeholderTitle: 'Verified Tour Operator Review Slot',
                note: 'Reserved for authenticated reviews from US, European, and domestic group tour planners.',
              },
            ].map((slot) => (
              <div
                key={slot.segment}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-blue-700">{slot.segment}</p>
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-900">
                    {slot.placeholderTitle}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{slot.note}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500">
                  Placeholder content — no fabricated reviews displayed
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Travel & Coach Planning Guides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
              Planning Knowledge Base
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              UK Coach Hire Guides &amp; Expert Briefings
            </h2>
          </div>
          <Link
            to="/articles"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            Browse all {articles.length} guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((guide) => (
            <Link
              key={guide.slug}
              to={`/articles/${guide.slug}`}
              className="group bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                  <span className="font-medium text-blue-700">{guide.category}</span>
                  <span className="tabular-nums">{guide.readTimeMinutes} min read</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                Read full briefing
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Homepage FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">Common Questions</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>
          <Link
            to="/faq"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            View all FAQs
          </Link>
        </div>

        <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          {faqs.slice(0, 5).map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="font-display text-base font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Conversion CTA */}
        <div className="mt-14 bg-blue-700 text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to Plan Your Group Journey?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100 max-w-xl">
              Submit your UK pickup, destination, and passenger requirements for a tailored written quotation.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-blue-900 bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Get Your Free Quote
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
