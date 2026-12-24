# Search setup

`npm run build` generates the six public pages with their content, titles, descriptions, canonical URLs, and social previews in the initial HTML. The homepage also includes WebSite and Organization structured data. The canonical origin is `https://zytic.tech`. The build generates a sitemap and lists it in `robots.txt`.

Publish `dist` to the host and attach the HTTPS domain. Cloudflare Pages serves extensionless routes from the generated `.html` files and uses `404.html` for missing URLs. The build includes a permanent redirect from the former Solutions route to the matching Services section. On other hosts, configure equivalent clean URLs, the redirect, and an HTTP 404 response for unknown paths. Redirect any active HTTP or www aliases to `https://zytic.tech`.

Once the domain resolves and the deployed pages return HTTP 200, add or verify the domain in [Google Search Console](https://search.google.com/search-console/), submit `https://zytic.tech/sitemap.xml`, and run URL Inspection on the homepage and Services page.
