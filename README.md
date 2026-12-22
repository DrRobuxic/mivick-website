# Mivick website

Static, multi-page website published through GitHub Pages.

## Public routes

The canonical page URLs use directory-based routes so visitors do not see `.html`:

| Page | URL |
| --- | --- |
| Home | `/` |
| Capabilities | `/capabilities/` |
| Services | `/services/` |
| Examples | `/examples/` |
| Pricing | `/pricing/` |
| Our approach | `/approach/` |
| FAQ | `/faq/` |
| Leadership | `/leadership/` |
| About | `/about/` |
| Contact | `/contact/` |
| Privacy | `/privacy/` |

Each route is served by its own `index.html` inside the matching directory. Shared styles, scripts, and image assets remain at the repository root and are referenced with root-relative paths.

## Compatibility

The former root-level page addresses (`about.html`, `services.html`, and so on) remain in place as lightweight redirects to the canonical route. `/index.html` redirects to `/`. The legacy `/partnership.html` address redirects to `/services/`.

## Editing and checking

Page content lives in `scripts/build.mjs`; the HTML files are generated, so do not edit them by hand. Styles are in `site.css` and behaviour in `site.js`.

```bash
node scripts/build.mjs
node scripts/check.mjs
node scripts/serve.mjs
```

## Navigation

- The logo links home. The header links to Services, Examples, Pricing, About and Contact; the footer lists the rest.
- The current page is marked with `aria-current="page"`.
- The mobile menu closes after a destination is selected, when the user clicks outside it, or when Escape is pressed.

## Deploying on GitHub Pages

1. Keep the contents of this folder at the repository root.
2. Commit and push the changes to the branch configured for GitHub Pages.
3. Wait for the Pages deployment action to finish, then test the canonical URLs above.
4. Confirm that old `.html` links redirect to their clean URLs.

No server-side rewrite rules or framework are required. The generated HTML is committed, so GitHub Pages does not need to run a build.
