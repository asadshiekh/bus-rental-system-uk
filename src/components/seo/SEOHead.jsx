import { useEffect } from 'react';

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr, key) {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

export function SEOHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = '/src/assets/images/hero_uk_coach_1796427108700.jpg',
  articleMeta = null,
  noIndex = false,
  structuredData = [],
}) {
  useEffect(() => {
    const origin = window.location.origin;
    const resolvedPath = canonicalPath ?? window.location.pathname;
    const canonicalUrl = `${origin}${resolvedPath === '/' ? '' : resolvedPath}`;
    const resolvedImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    if (ogType === 'article' && articleMeta) {
      if (articleMeta.publishedTime) {
        upsertMeta('property', 'article:published_time', articleMeta.publishedTime);
      }
      if (articleMeta.modifiedTime) {
        upsertMeta('property', 'article:modified_time', articleMeta.modifiedTime);
      }
      if (articleMeta.section) {
        upsertMeta('property', 'article:section', articleMeta.section);
      }
    } else {
      removeMeta('property', 'article:published_time');
      removeMeta('property', 'article:modified_time');
      removeMeta('property', 'article:section');
    }

    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const oldScripts = document.head.querySelectorAll('script[data-albion-ld="true"]');
    oldScripts.forEach((node) => node.remove());

    for (const schema of structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-albion-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, ogType, ogImage, articleMeta, noIndex, structuredData]);

  return null;
}
