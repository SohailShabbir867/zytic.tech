import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NOT_FOUND_SEO, SEO_PAGES, SITE_NAME } from '../../data/seo';

function setMeta(attribute, key, value) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = value;
}

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const page = SEO_PAGES[path] || NOT_FOUND_SEO;
    document.title = page.title;
    setMeta('name', 'description', page.description);
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', 'website');
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    setMeta('name', 'robots', SEO_PAGES[path] ? 'index, follow' : 'noindex, follow');
    const origin = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '');
    let organization = document.getElementById('organization-schema');
    if (origin && path === '/') {
      if (!organization) {
        organization = document.createElement('script');
        organization.id = 'organization-schema';
        organization.type = 'application/ld+json';
        document.head.appendChild(organization);
      }
      organization.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: origin + '/',
        description: SEO_PAGES['/'].description,
      });
    } else {
      organization?.remove();
    }
    let canonical = document.querySelector('link[rel="canonical"]');
    if (origin && SEO_PAGES[path]) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = origin + (path === '/' ? '/' : path);
      setMeta('property', 'og:url', canonical.href);
    } else {
      canonical?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    }
  }, [pathname]);
  return null;
}
