import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Route } from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SafeImage } from '../components/common/SafeImage.tsx';
import { DestinationMap } from '../components/maps/DestinationMap.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';

export function DestinationDetailPage({ mapsEnabled }: { mapsEnabled: boolean }) {
  const { slug } = useParams<{ slug: string }>();
  const { destinations, services } = usePlatformCatalog();
  const city = destinations.find((d) => d.slug === slug);

  if (!city) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <SEOHead
          title="Destination Not Found | Albion Coachways"
          description="The requested UK destination page could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-bold text-slate-900">Destination Not Found</h1>
        <p className="mt-3 text-sm text-slate-600">
          Explore our 15 UK city coach hire guides instead.
        </p>
        <Link
          to="/destinations"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg"
        >
          View All UK Destinations
        </Link>
      </div>
    );
  }

  const otherCities = destinations.filter((d) => d.slug !== city.slug).slice(0, 6);
  const origin = window.location.origin;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
      { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${origin}/destinations` },
      {
        '@type': 'ListItem',
        position: 3,
        name: city.name,
        item: `${origin}/destinations/${city.slug}`,
      },
    ],
  };

  const faqSchema =
    city.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: city.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title={city.seoTitle}
        description={city.seoDescription}
        canonicalPath={`/destinations/${city.slug}`}
        structuredData={faqSchema ? [breadcrumbSchema, faqSchema] : [breadcrumbSchema]}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Destinations', to: '/destinations' },
          { label: city.name },
        ]}
      />

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-semibold text-blue-700 tracking-wide flex items-center gap-1.5 mb-2">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{city.region}</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Bus &amp; Coach Hire in {city.name}
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{city.intro}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/book"
              state={{ prefill: { pickupLocation: city.name } }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              Get a {city.name} Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Browse Fleet Services
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-64 lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <SafeImage
              src={city.imageUrl}
              alt={`${city.name} UK coach hire and group travel`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Attractions, Services & Interactive City Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-5">
            Popular Attractions &amp; Group Venues in {city.name}
          </h2>
          <ul className="space-y-3.5">
            {city.attractions.map((attr) => (
              <li key={attr} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{attr}</span>
              </li>
            ))}
          </ul>

          <h3 className="font-display text-lg font-bold text-slate-900 mt-8 mb-3">
            Coach &amp; Minibus Services Available
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {city.servicesAvailable.map((srv) => (
              <li key={srv} className="pb-2 border-b border-slate-100 last:border-b-0">
                {srv}
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-6 space-y-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Route className="w-5 h-5 text-blue-700" aria-hidden="true" />
              Popular Coach Routes from {city.name}
            </h2>
            <div className="divide-y divide-slate-200">
              {city.popularRoutes.map((route) => (
                <div key={route.destination} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {city.name} to {route.destination}
                    </p>
                    <p className="text-xs text-slate-500">{route.corridor}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-slate-700 tabular-nums">
                      {route.distanceNote}
                    </p>
                    <Link
                      to="/book"
                      state={{
                        prefill: {
                          pickupLocation: city.name,
                          destination: route.destination,
                        },
                      }}
                      className="text-xs font-semibold text-blue-700 hover:text-blue-800"
                    >
                      Quote route
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {mapsEnabled && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-slate-900 mb-3">
                {city.name} Coverage Map
              </h2>
              <DestinationMap name={city.name} region={city.region} lat={city.lat} lng={city.lng} />
            </div>
          )}
        </section>
      </div>

      {/* FAQs */}
      {city.faqs.length > 0 && (
        <section className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
            {city.name} Coach Hire FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {city.faqs.map((faq) => (
              <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h3 className="font-display text-base font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Internal Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Other UK Destinations
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                to={`/destinations/${other.slug}`}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-800 rounded-lg border border-slate-200 transition-colors"
              >
                {other.name}
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Bookable Services in {city.name}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {services.slice(0, 6).map((srv) => (
              <Link
                key={srv.slug}
                to={`/services/${srv.slug}`}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-800 rounded-lg border border-slate-200 transition-colors"
              >
                {srv.title}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
