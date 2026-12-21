# Mivick website

Static, multi-page website published through GitHub Pages.

## Public routes

The canonical page URLs use directory-based routes so visitors do not see `.html`:

| Page | URL |
| --- | --- |
| Home | `/` |
| Capabilities | `/capabilities/` |
| Services | `/services/` |
| Pricing | `/pricing/` |
| Our approach | `/approach/` |
| FAQ | `/faq/` |
| Leadership | `/leadership/` |
| About | `/about/` |
| Contact | `/contact/` |

Each route is served by its own `index.html` inside the matching directory. Shared styles, scripts, and image assets remain at the repository root and are referenced with root-relative paths.

## Compatibility

The former root-level page addresses (`about.html`, `services.html`, and so on) remain in place as lightweight redirects to the canonical route. `/index.html` redirects to `/`. The legacy `/partnership.html` address redirects to `/services/`.

## Navigation

- The primary navigation includes a visible Home link.
- The current page is marked with `aria-current="page"` by the site script.
- The mobile menu closes after a destination is selected, when the user clicks outside it, or when Escape is pressed.
- Navigation remains available in the mobile menu; some secondary links are hidden only in the narrow tablet-width desktop navigation to prevent crowding.

## Deploying on GitHub Pages

1. Keep the contents of this folder at the repository root.
2. Commit and push the changes to the branch configured for GitHub Pages.
3. Wait for the Pages deployment action to finish, then test the canonical URLs above.
4. Confirm that old `.html` links redirect to their clean URLs.

No server-side rewrite rules or framework build step are required.
