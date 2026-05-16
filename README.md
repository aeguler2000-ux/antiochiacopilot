# Antiochia Event Catering — Final Static Site Package

This is a Cloudflare Pages / GitHub-ready static website package.

## Upload
1. Push all files to a GitHub repository.
2. In Cloudflare Pages, connect the repository.
3. Build command: leave empty.
4. Output directory: `/` or root.

## Important replacements before launch
- Replace placeholder email if needed: `info@antiochia-events.ch`
- Confirm WhatsApp number: `+41 77 997 92 30`
- Replace SVG placeholder visuals with real photos/videos.
- Replace all legal placeholder pages with finalized Swiss-law aware texts.
- Connect forms to a secure backend endpoint.

## Security notes
The `_headers` file includes recommended Cloudflare headers. Review CSP before adding third-party tools like Calendly, Google Analytics, Meta Pixel, maps, fonts or external forms.

## Forms
Current forms are frontend prototypes only. Recommended production setup:
- Cloudflare Functions endpoint `/api/inquiries`
- Cloudflare Turnstile verification server-side
- Server-side validation and sanitization
- Rate limiting
- Transactional email provider
- No API keys in frontend

## SEO / AI visibility
Included:
- JSON-LD structured data
- Sitemap
- Robots.txt
- Open Graph and Twitter metadata
- Semantic page titles and descriptions
- Favicon / site mark

## Languages
The site includes language positioning and language selector UI for English, German, French, Turkish and Kurmancî. Full page-by-page professional translations should be added before multilingual launch.
