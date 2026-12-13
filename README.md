# coderstuff-landlord-web

Platform owner console of CoderStuff One (organisations, plans, billing, gateways). Separate domain and sign-in from the tenant app.
Same skeleton as coderstuff-web. Design: `design/dashboards.html` in coderstuff-docs.

## Run (PowerShell)

The shared package is private, so npm needs a GitHub token with `read:packages`:

```
gh auth refresh -h github.com -s read:packages   # once
$env:NODE_AUTH_TOKEN = gh auth token
npm ci
npm run dev
```

Opens on http://localhost:5174.

## Checks

`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Adding a page

Add the menu entry in `src/app/nav.ts` and its texts in every file of `src/i18n/`.
Use logical classes (`ps-`, `me-`, `start-`), never left or right, so right-to-left works.
