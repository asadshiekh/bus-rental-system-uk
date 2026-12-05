import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import { GENERATED_IMAGES } from '../content/seedContent.ts';
import { usePlatformCatalog } from '../context/PlatformContext.tsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.tsx';
import { SafeImage } from '../components/common/SafeImage.tsx';
import { SEOHead } from '../components/seo/SEOHead.tsx';

export function AboutPage() {
  const { siteContent } = usePlatformCatalog();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      { '@type': 'ListItem', position: 2, name: 'About Us', item: `${window.location.origin}/about` },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="About Albion Coachways | UK Group Transport Specialists"
        description="Learn about Albion Coachways, our UK PSV safety standards, vetted coach operator network, and transparent group charter quotation workflow."
        canonicalPath="/about"
        structuredData={[breadcrumbSchema]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
            About Albion Coachways
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Dependable Group Transport Built Around Real UK Operations
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {siteContent.company_mission ||
              'Albion Coachways connects group travel organisers with vetted UK coach and minibus operators through transparent quotation workflows, safety-first driver standards, and responsive human dispatch.'}
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Whether coordinating a 16-seat executive minibus in Oxfordshire, multi-coach airport transfers at Heathrow, or a cross-border tour from London to Edinburgh, we focus on realistic schedules, legal driver hours, and clear communication from initial quote to final drop-off.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="h-64 lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <SafeImage
              src={GENERATED_IMAGES.executiveCoach}
              alt="Executive UK touring coach ready for departure"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {[
          {
            icon: ShieldCheck,
            title: 'Safety & Regulatory Compliance',
            body: 'Operations adhere strictly to UK PSV Operator Licensing, DVSA vehicle inspection intervals, fitted passenger seatbelts, and GB/EU Drivers’ Hours regulations.',
          },
          {
            icon: CheckCircle2,
            title: 'Honest Quotation Standards',
            body: 'Rather than showing automated placeholder prices that change later, our team verifies exact vehicle availability, airport parking, and ULEZ charges before quoting.',
          },
          {
            icon: Globe2,
            title: 'UK, European & US Organisers',
            body: 'Designed for domestic UK schools, businesses, and families alongside European and North American travel planners coordinating British group tours.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <section
              key={card.title}
              className="bg-white border border-slate-200 rounded-2xl p-6"
            >
              <Icon className="w-6 h-6 text-blue-700 mb-3" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900">{card.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.body}</p>
            </section>
          );
        })}
      </div>

      <section className="mt-12 bg-slate-900 text-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-xl font-bold text-white">
            Operator Registration &amp; Corporate Credentials
          </h2>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Placeholder Notice: Company registration numbers, registered UK office address, and Operator Licence (O-Licence) identifiers should be inserted here prior to commercial launch.
          </p>
        </div>
        <Link
          to="/book"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Plan Your Journey
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
