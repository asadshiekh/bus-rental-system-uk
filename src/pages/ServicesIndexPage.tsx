import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SafeImage } from '../components/common/SafeImage.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';

export function ServicesIndexPage() {
  const { services } = usePlatformCatalog();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${window.location.origin}/services` },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="UK Bus & Coach Rental Services | Albion Coachways"
        description="Explore all 10 UK bus and coach rental services including coach hire, minibus hire, airport transfers, corporate transport, school trips, and tours."
        canonicalPath="/services"
        structuredData={[breadcrumbSchema]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

      <div className="max-w-3xl mb-12">
        <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">Fleet &amp; Charter Categories</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Bus &amp; Coach Rental Services Across the UK
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          From 8-seat executive minibuses to multi-coach corporate conference shuttles, choose a specialist service below to view vehicle options, planning advice, and quotation steps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <article
            key={service.slug}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-colors"
          >
            <div>
              <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                <SafeImage
                  src={service.imageUrl}
                  alt={`${service.title} service in the United Kingdom`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-slate-500 mb-1.5 tabular-nums">{service.capacityRange}</p>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  <Link to={`/services/${service.slug}`} className="hover:text-blue-700 transition-colors">
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.shortSummary}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-slate-100">
              <Link
                to={`/services/${service.slug}`}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5"
              >
                Explore service
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book"
                className="text-xs font-semibold text-slate-700 hover:text-slate-900 underline underline-offset-4"
              >
                Request quote
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
