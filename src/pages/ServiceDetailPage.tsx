import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SafeImage } from '../components/common/SafeImage.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { services, destinations } = usePlatformCatalog();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <SEOHead
          title="Service Not Found | Albion Coachways"
          description="The requested bus or coach rental service page could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-bold text-slate-900">Service Not Found</h1>
        <p className="mt-3 text-sm text-slate-600">
          Browse all available UK coach and minibus services below.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg"
        >
          View All Services
        </Link>
      </div>
    );
  }

  const relatedServices = services.filter(
    (s) => s.slug !== service.slug && (service.relatedSlugs.includes(s.slug) || true),
  ).slice(0, 3);

  const origin = window.location.origin;
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} UK`,
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: 'Albion Coachways',
      url: origin,
    },
    areaServed: 'United Kingdom',
    description: service.seoDescription,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}/services` },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: `${origin}/services/${service.slug}`,
      },
    ],
  };

  const faqSchema =
    service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const schemas = faqSchema ? [serviceSchema, breadcrumbSchema, faqSchema] : [serviceSchema, breadcrumbSchema];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        structuredData={schemas}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2 tabular-nums">
            {service.capacityRange} · United Kingdom &amp; Europe
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {service.title}
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{service.intro}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/book"
              state={{ prefill: { specialRequirements: `Service interest: ${service.title}` } }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              Get Your Free Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Ask Operations Desk
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-64 lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <SafeImage
              src={service.imageUrl}
              alt={`${service.title} vehicle charter`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Highlights & Ideal For */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-5">
            What Is Included in Every {service.title} Quotation
          </h2>
          <ul className="space-y-4">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 bg-slate-900 text-slate-100 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-white mb-4">Ideal Use Cases</h2>
          <ul className="space-y-3 text-sm text-slate-300">
            {service.idealFor.map((useCase) => (
              <li key={useCase} className="pb-3 border-b border-slate-800 last:border-b-0">
                {useCase}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <section className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
            {service.title} Questions &amp; Planning Guidance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h3 className="font-display text-base font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Internal Links: Related Services & Major UK Hubs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Related Transport Services
          </h2>
          <div className="space-y-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{rel.title}</p>
                  <p className="text-xs text-slate-500">{rel.capacityRange}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Popular UK Cities for {service.title}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {destinations.slice(0, 9).map((city) => (
              <Link
                key={city.slug}
                to={`/destinations/${city.slug}`}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-800 rounded-lg border border-slate-200 transition-colors"
              >
                {city.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
