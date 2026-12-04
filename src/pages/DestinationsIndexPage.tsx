import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SafeImage } from '../components/common/SafeImage.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';

export function DestinationsIndexPage() {
  const { destinations } = usePlatformCatalog();
  const [regionFilter, setRegionFilter] = useState<string>('All');

  const regions = useMemo(() => {
    const unique = Array.from(new Set(destinations.map((d) => d.region)));
    return ['All', ...unique];
  }, [destinations]);

  const filtered = useMemo(
    () =>
      regionFilter === 'All'
        ? destinations
        : destinations.filter((d) => d.region === regionFilter),
    [destinations, regionFilter],
  );

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'UK Destinations',
        item: `${window.location.origin}/destinations`,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="UK Coach Hire Destinations | 15 Major Cities | Albion Coachways"
        description="Explore bus, minibus, and coach hire across 15 major UK destinations including London, Manchester, Birmingham, Edinburgh, Glasgow, Liverpool, Oxford, and York."
        canonicalPath="/destinations"
        structuredData={[breadcrumbSchema]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'UK Destinations' }]} />

      <div className="max-w-3xl mb-8">
        <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">United Kingdom Network</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          UK Destinations for Private Bus &amp; Coach Hire
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Select a city below to review local coach set-down logistics, popular regional routes, key attractions, and Clean Air Zone guidance.
        </p>
      </div>

      {/* Interactive Region Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl mb-8 w-fit">
        {regions.map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => setRegionFilter(region)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              regionFilter === region
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((city) => (
          <article
            key={city.slug}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-colors"
          >
            <div>
              <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                <SafeImage
                  src={city.imageUrl}
                  alt={`Coach and bus hire in ${city.name}, ${city.region}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                  <span>{city.region}</span>
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  <Link to={`/destinations/${city.slug}`} className="hover:text-blue-700 transition-colors">
                    Coach Hire {city.name}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{city.tagline}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
              <Link
                to={`/destinations/${city.slug}`}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5"
              >
                View {city.name} guide
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book"
                state={{ prefill: { pickupLocation: city.name } }}
                className="text-xs font-semibold text-slate-700 hover:text-slate-900 underline underline-offset-4"
              >
                Get quote
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
