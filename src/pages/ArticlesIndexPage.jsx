import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search } from 'lucide-react';
import { ARTICLE_CATEGORIES } from '../content/articlesData.js';
import { usePlatformCatalog } from '../context/PlatformContext.jsx';
import { Breadcrumbs } from '../components/common/Breadcrumbs.jsx';
import { SafeImage } from '../components/common/SafeImage.jsx';
import { SEOHead } from '../components/seo/SEOHead.jsx';

export function ArticlesIndexPage() {
  const { articles } = usePlatformCatalog();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(
    ARTICLE_CATEGORIES.includes(initialCat) ? initialCat : 'All',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const catOk = selectedCategory === 'All' || art.category === selectedCategory;
      const textOk =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        (art.keywords || []).some((k) => k.toLowerCase().includes(q));
      return catOk && textOk;
    });
  }, [articles, selectedCategory, searchQuery]);

  const origin = window.location.origin;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
      { '@type': 'ListItem', position: 2, name: 'Guides & Articles', item: `${origin}/articles` },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'UK Bus & Coach Hire Guides & Travel Planning Articles',
    description:
      'Over 50 practical UK coach hire, airport transfer, school safeguarding, fleet capacity, and route planning guides from Albion Coachways.',
    url: `${origin}/articles`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: articles.length,
      itemListElement: articles.slice(0, 20).map((art, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${origin}/articles/${art.slug}`,
        name: art.title,
      })),
    },
  };

  const spotlight =
    selectedCategory === 'All' && searchQuery.trim() === '' && filtered.length > 0
      ? filtered[0]
      : null;
  const gridItems = spotlight ? filtered.slice(1) : filtered;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SEOHead
        title="UK Coach Hire Guides & 50+ Travel Articles | Albion Coachways"
        description="Browse 54 comprehensive UK bus and coach hire planning guides covering Heathrow pickups, London ULEZ, school trips, fleet sizes, and British tours."
        canonicalPath="/articles"
        structuredData={[breadcrumbSchema, collectionSchema]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Guides & Articles' }]} />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-700 tracking-wide mb-2">
            Editorial Resource Hub · {articles.length} Published Guides
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            UK Bus &amp; Coach Hire Planning Guides
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            In-depth operational briefings for UK travel coordinators, school Educational Visits leads, corporate planners, and inbound tour operators.
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 54 guides (e.g. ULEZ, Heathrow)..."
            aria-label="Search coach hire articles"
            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
          />
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl mb-10 w-fit">
        {ARTICLE_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleCategoryChange(category)}
            className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === category
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {spotlight && (
        <article className="mb-10 bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 min-h-[240px] bg-slate-100">
            <SafeImage
              src={spotlight.imageUrl}
              alt={spotlight.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                <span className="font-semibold text-blue-700">{spotlight.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {spotlight.readTimeMinutes} min read
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={spotlight.publishedAt}>{spotlight.publishedAt}</time>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                <Link
                  to={`/articles/${spotlight.slug}`}
                  className="hover:text-blue-700 transition-colors"
                >
                  {spotlight.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {spotlight.excerpt}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                to={`/articles/${spotlight.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Read featured briefing
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <span className="text-xs text-slate-500">{spotlight.author}</span>
            </div>
          </div>
        </article>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-600">
          No articles match your current filter.{' '}
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('All');
              setSearchQuery('');
            }}
            className="text-blue-700 font-semibold underline ml-1"
          >
            Show all {articles.length} guides
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-5 tabular-nums">
            <span>
              Showing {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </span>
            <Link to="/book" className="font-semibold text-blue-700 hover:underline">
              Need a tailored quote? Submit your route
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridItems.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <SafeImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-medium text-blue-700 truncate">{article.category}</span>
                      <span className="shrink-0 tabular-nums">{article.readTimeMinutes} min read</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      <Link
                        to={`/articles/${article.slug}`}
                        className="hover:text-blue-700 transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Read guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <time dateTime={article.publishedAt} className="text-slate-400 tabular-nums">
                    {article.publishedAt}
                  </time>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
