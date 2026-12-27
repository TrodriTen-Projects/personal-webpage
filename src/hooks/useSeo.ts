import { useEffect } from 'react';
import { SITE, type SeoInput } from '../lib/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Reescribe el <head> al navegar en el cliente. La carga inicial ya llega correcta desde el prerender. */
export function useSeo({ title, description, path, lang, noindex = false, image }: SeoInput): void {
  const { path: imagePath, alt: imageAlt } = image;
  useEffect(() => {
    const url = SITE + (path === '/' ? '/' : path);
    document.title = title;
    document.documentElement.lang = lang;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', SITE + imagePath);
    upsertMeta('property', 'og:image:alt', imageAlt);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', SITE + imagePath);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = url;
    }
  }, [title, description, path, lang, noindex, imagePath, imageAlt]);
}
