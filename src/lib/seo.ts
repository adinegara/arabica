import { useEffect } from 'react';

// Canonical production home. Keep in sync with public/sitemap.xml and robots.txt.
export const SITE_URL = 'https://arabica.asaluka.id';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/arabica-logo-512.png`;

type JsonLd = Record<string, unknown>;

export interface SeoInput {
  title: string;
  description: string;
  /** Path beginning with "/", e.g. "/pegon". Used for canonical + og:url. */
  path: string;
  /** BCP-47 language of the page content, e.g. "id" or "en". */
  lang?: string;
  image?: string;
  /** One or more JSON-LD structured-data blocks. */
  jsonLd?: JsonLd | JsonLd[];
}

/** Create or update a <meta>/<link> tag identified by a unique CSS selector. */
function upsertTag(
  selector: string,
  create: () => HTMLElement,
  apply: (el: HTMLElement) => void,
): void {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  apply(el);
}

function setMetaByName(name: string, content: string): void {
  upsertTag(
    `meta[name="${name}"]`,
    () => {
      const m = document.createElement('meta');
      m.setAttribute('name', name);
      return m;
    },
    (el) => el.setAttribute('content', content),
  );
}

function setMetaByProperty(property: string, content: string): void {
  upsertTag(
    `meta[property="${property}"]`,
    () => {
      const m = document.createElement('meta');
      m.setAttribute('property', property);
      return m;
    },
    (el) => el.setAttribute('content', content),
  );
}

/**
 * Sets document title, meta description, canonical, Open Graph / Twitter tags,
 * and JSON-LD structured data for the current route. Dependency-free; safe for
 * this client-rendered SPA. JSON-LD blocks are tagged with data-seo so they are
 * cleared on route change.
 */
export function useSEO({ title, description, path, lang = 'id', image = DEFAULT_OG_IMAGE, jsonLd }: SeoInput): void {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;

    document.title = title;
    document.documentElement.setAttribute('lang', lang);

    setMetaByName('description', description);

    upsertTag(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      },
      (el) => el.setAttribute('href', url),
    );

    setMetaByProperty('og:title', title);
    setMetaByProperty('og:description', description);
    setMetaByProperty('og:url', url);
    setMetaByProperty('og:type', 'website');
    setMetaByProperty('og:image', image);
    setMetaByProperty('og:locale', lang === 'id' ? 'id_ID' : 'en_US');

    setMetaByName('twitter:card', 'summary_large_image');
    setMetaByName('twitter:title', title);
    setMetaByName('twitter:description', description);
    setMetaByName('twitter:image', image);

    // Replace any JSON-LD we previously injected, then add the current blocks.
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo]')
      .forEach((n) => n.remove());

    if (jsonLd) {
      const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      for (const block of blocks) {
        const script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-seo', 'true');
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
      }
    }
  }, [title, description, path, lang, image, jsonLd]);
}
