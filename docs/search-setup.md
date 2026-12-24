# Search setup

The production build generates page-specific HTML titles, descriptions and social sharing metadata for the six public routes. Client-side navigation updates the same metadata.

Set `VITE_SITE_URL` to the verified public site origin before running `npm run build`, for example `https://example.com`. The value must contain only the scheme and host. When set, the build writes canonical and Open Graph URLs, organization structured data on the home page, `sitemap.xml`, and a sitemap reference in `robots.txt`. Without it, those URLs are omitted to avoid pointing search engines to an unverified domain.

Configure hosting so each route serves its generated `index.html` and existing client-side paths can be refreshed. Unknown paths should return an HTTP 404 using the host's 404 configuration. The application shows a not-found page and adds a noindex directive, but an SPA fallback alone can still return HTTP 200.

After deployment, verify the production domain in Google Search Console, inspect important pages and submit the sitemap. The site currently renders page content with JavaScript, so confirm the rendered page in URL Inspection. The insight and work details currently open in dialogs rather than separate indexable URLs.
