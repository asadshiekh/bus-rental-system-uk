import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Clock, User } from 'lucide-react';
import { usePlatformCatalog } from '../context/PlatformContext.jsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.jsx';
import { SafeImage } from '../components/common/SafeImage.jsx';
import { SEOHead } from '../components/seo/SEOHead.jsx';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const { articles, services, destinations } = usePlatformCatalog();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <SEOHead
          title="Article Not Found | Albion Coachways"
          description="The requested UK coach hire guide could not be found."
          noIndex
        />
        <h1 className="font-display text-3xl font-bold text-slate-900">Guide Not Found</h1>
        <p className="mt-3 text-sm text-slate-600">
          Browse our full library of over 50 UK bus and coach planning guides below.
        </p>
        <Link
          to="/articles"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg"
        >
          Browse All Guides
        </Link>
      </div>
    );
  }

  const matchedService = services.find((s) => s.slug === article.relatedServiceSlug);
  const matchedDestination = destinations.find((d) => d.slug === article.relatedDestinationSlug);

  const sameCategoryArticles = articles.filter(
    (a) => a.slug !== article.slug && a.category === article.category,
  );
  const otherArticles = articles.filter(
    (a) => a.slug !== article.slug && a.category !== article.category,
  );
  const relatedArticles = [...sameCategoryArticles, ...otherArticles].slice(0, 3);

  const origin = window.location.origin;
  const articleUrl = `${origin}/articles/${article.slug}`;
  const fullImageUrl = article.imageUrl.startsWith('http')
    ? article.imageUrl
    : `${origin}${article.imageUrl}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    image: [fullImageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.author || 'Albion Coachways',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Albion Coachways',
      url: origin,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    articleSection: article.category,
    keywords: (article.keywords || []).join(', '),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
      { '@type': 'ListItem', position: 2, name: 'Guides & Articles', item: `${origin}/articles` },
      { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
    ],
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const schemas = faqSchema
    ? [articleSchema, breadcrumbSchema, faqSchema]
    : [articleSchema, breadcrumbSchema];

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/articles/${article.slug}`}
        ogType="article"
        ogImage={article.imageUrl}
        articleMeta={{
          publishedTime: article.publishedAt,
          modifiedTime: article.updatedAt,
          section: article.category,
        }}
        structuredData={schemas}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Guides & Articles', to: '/articles' },
          { label: article.category, to: `/articles?category=${encodeURIComponent(article.category)}` },
          { label: article.title },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Main Article Body */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="aspect-[16/9] bg-slate-100 border-b border-slate-200">
            <SafeImage
              src={article.imageUrl}
              alt={article.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 mb-4">
              <Link
                to={`/articles?category=${encodeURIComponent(article.category)}`}
                className="font-semibold text-blue-700 hover:underline"
              >
                {article.category}
              </Link>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {article.readTimeMinutes} min read
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                Published <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                {article.author}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed border-b border-slate-200 pb-6">
              {article.excerpt}
            </p>

            {/* Key Takeaways Box */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <section
                aria-label="Key takeaways"
                className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6"
              >
                <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">
                  Key Planning Takeaways
                </h2>
                <ul className="space-y-2.5">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Editorial Sections */}
            <div className="mt-8 space-y-8">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-base text-slate-700 leading-relaxed">{section.body}</p>
                </section>
              ))}
            </div>

            {/* Article FAQs */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="mt-10 pt-8 border-t border-slate-200">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-5">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-5"
                    >
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Sticky Sidebar: Quote CTA + Internal Links */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-slate-900 text-white rounded-2xl p-6">
            <p className="text-xs font-semibold text-blue-400 tracking-wide mb-2">
              UK Dispatch &amp; Fleet Quotes
            </p>
            <h2 className="font-display text-xl font-bold">
              Need a Quote for This Journey?
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Submit your UK pickup point, passenger headcount, and travel dates for a reviewed written coach quotation.
            </p>
            <Link
              to="/book"
              state={{
                prefill: {
                  pickupLocation: matchedDestination?.name || '',
                  specialRequirements: `Guide reference: ${article.title}`,
                },
              }}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors"
            >
              Get Your Free Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {(matchedService || matchedDestination) && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Related UK Services &amp; Hubs
              </h2>
              {matchedService && (
                <Link
                  to={`/services/${matchedService.slug}`}
                  className="block p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-colors"
                >
                  <p className="text-xs text-blue-700 font-semibold">Service Guide</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{matchedService.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{matchedService.capacityRange}</p>
                </Link>
              )}
              {matchedDestination && (
                <Link
                  to={`/destinations/${matchedDestination.slug}`}
                  className="block p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-colors"
                >
                  <p className="text-xs text-blue-700 font-semibold">Destination Coverage</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    Coach Hire {matchedDestination.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{matchedDestination.region}</p>
                </Link>
              )}
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Related Planning Guides
              </h2>
              <Link to="/articles" className="text-xs font-semibold text-blue-700 hover:underline">
                All {articles.length} guides
              </Link>
            </div>
            <div className="space-y-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/articles/${rel.slug}`}
                  className="block p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <p className="text-xs text-blue-700 font-medium">{rel.category}</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                    {rel.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
