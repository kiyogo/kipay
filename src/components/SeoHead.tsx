import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: { name: string; path: string }[];
  faqItems?: { q: string; a: string }[];
  noindex?: boolean;
}

const ORIGIN = 'https://kipay.vn';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  el.href = href;
}

export function SeoHead({ title, description, path, breadcrumbs, faqItems, noindex }: SeoHeadProps) {
  useEffect(() => {
    const cleanTitle = title.replace(/\s*—\s*/g, ' | ');
    const fullTitle = cleanTitle.includes('KiPay') ? cleanTitle : `${cleanTitle} | KiPay`;
    const canonicalUrl = `${ORIGIN}${path === '/' ? '/' : path}`;
    const robotsValue = noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robotsValue);
    upsertMeta('name', 'googlebot', robotsValue);
    upsertMeta('property', 'og:site_name', 'KiPay');
    upsertMeta('property', 'og:locale', 'vi_VN');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', `${ORIGIN}/og-kipay-v2.jpg`);
    upsertMeta('property', 'og:image:secure_url', `${ORIGIN}/og-kipay-v2.jpg`);
    upsertMeta('property', 'og:image:type', 'image/jpeg');
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', fullTitle);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', `${ORIGIN}/og-kipay-v2.jpg`);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, { hreflang: 'vi-VN' });
    upsertLink('alternate', canonicalUrl, { hreflang: 'x-default' });

    // Factual WebPage / Organization / BreadcrumbList / FAQPage JSON-LD only
    const ldId = 'kipay-structured-data';
    let script = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = ldId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        name: fullTitle,
        description,
        url: canonicalUrl,
        inLanguage: 'vi',
        isPartOf: {
          '@id': `${ORIGIN}/#website`,
        },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${ORIGIN}${b.path}`,
        })),
      });
    }

    if (faqItems && faqItems.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, breadcrumbs, faqItems, noindex]);

  return null;
}
