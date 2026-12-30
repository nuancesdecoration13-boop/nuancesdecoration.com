import { useEffect, useMemo } from 'react';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  jsonLd?: object | object[];
}

const SITE_URL = 'https://nuancesdecoration.com';
const DEFAULT_IMAGE = 'pose-installation.jpg';

export default function Seo({ title, description, path, image = DEFAULT_IMAGE, noIndex = false, jsonLd }: SeoProps) {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  const fullUrl = `${SITE_URL}${normalizedPath}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}/${image.replace(/^\//, '')}`;
  const jsonLdBlocks: object[] = jsonLd === undefined ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  const jsonLdKey = useMemo(() => JSON.stringify(jsonLdBlocks), [jsonLdBlocks]);

  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let tag = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', fullUrl, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:image', imageUrl, 'property');
    setMeta('og:image:alt', title, 'property');
    setMeta('og:locale', 'fr_FR', 'property');
    setMeta('og:site_name', 'Nuances Décoration', 'property');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', imageUrl);
    setMeta('robots', noIndex ? 'noindex' : 'index');

    const link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      const newLink = document.createElement('link');
      newLink.rel = 'canonical';
      newLink.href = fullUrl;
      document.head.appendChild(newLink);
    } else {
      link.href = fullUrl;
    }

    const scripts: HTMLScriptElement[] = [];
    jsonLdBlocks.forEach((block) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
      scripts.push(script);
    });

    return () => {
      scripts.forEach((script) => script.remove());
    };
  }, [title, description, fullUrl, imageUrl, noIndex, jsonLdKey, jsonLdBlocks]);

  return null;
}
