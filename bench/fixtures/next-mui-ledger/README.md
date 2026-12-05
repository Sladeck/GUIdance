# Tidy Ledger

Invoicing and client billing for small bookkeeping firms (2 to 20 people).

Bookkeepers live in it all day on desktop: they create invoices, chase overdue ones and reconcile payments. Partners mostly use it on an iPad to approve invoices before they go out.

## Stack

Next.js (App Router) and MUI. The theme is in `src/theme/`. Some older screens still use `src/styles/colors.ts` and CSS modules; we are moving everything to the theme "when we have time".

## Dev

```bash
npm install
npm run dev
```

Open http://localhost:3000. Demo login: any email, password `demo`.

## Notes

- Dark mode is behind the toggle in the header. It is not finished.
- Brand colour is "Ledger blue". Marketing has the exact value somewhere.
