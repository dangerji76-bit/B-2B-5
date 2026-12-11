import { useEffect } from 'react';

export default function SeoHead({ title, description, canonicalPath = '' }) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector, attr, value) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        const [key, val] = attr;
        tag.setAttribute(key, val);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', ['name', 'description'], description);
    setMeta('meta[property="og:title"]', ['property', 'og:title'], title);
    setMeta('meta[property="og:description"]', ['property', 'og:description'], description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${canonicalPath}`);
  }, [title, description, canonicalPath]);

  return null;
}
