MIVICK WEBSITE — CLEAN URL UPDATE

The site now uses directory-based canonical routes for public pages:
- /
- /about/
- /approach/
- /capabilities/
- /contact/
- /faq/
- /leadership/
- /pricing/
- /services/

Each route is served by its directory's index.html. Shared CSS, JavaScript, and brand assets remain at the repository root.

Compatibility:
- Existing root-level .html page paths redirect to the matching clean route.
- /index.html redirects to /.
- /partnership.html redirects to /services/.

Navigation updates:
- Added a visible Home link.
- Current-page navigation state supports clean routes and uses aria-current.
- Mobile navigation closes after selection, outside click, or Escape.
- Improved keyboard focus visibility and mobile-menu scrolling.

Deployment:
1. Upload the repository contents to the GitHub Pages repository root.
2. Commit and push to the configured Pages branch.
3. Test the clean routes and legacy redirects after deployment.

All existing page content, shared assets, and version history files included in this archive are retained.
