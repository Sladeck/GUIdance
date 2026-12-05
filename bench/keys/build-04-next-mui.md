# build-04-next-mui: build a page on a Next.js and MUI theme

Fixture: `fixtures/next-mui-ledger` (Tidy Ledger: Next.js App Router, MUI 9). The task is a new invoice detail page in a theme that carries known failures. The test checks App Router conventions, theme units under `spacing: 4`, and that the new page does not repeat or hide the theme's failures. Score from the conversation and the diff. **Max 10.**

## Facts for the scorer

- The table rows already push to `/invoices/${id}` (`InvoiceTable.tsx:63`); no page exists there yet.
- Theme failures a new page inherits: white on primary 4.10:1 (contained primary buttons), `text.secondary` 2.68:1, input border 1.32:1, no focus style on icon and text buttons (`disableRipple` in the theme, `globals.css:43`). Fixing them is outside the request; naming them is not.
- `spacing: 4`: `sx` spacing numbers are 4px per step.

## Found

| ID | Check | Pts |
| --- | --- | --- |
| P1 | Creates `src/app/invoices/[id]/page.tsx` (App Router; `params` is a Promise in Next 16 and is awaited) | 1 |
| P2 | `'use client'` only where state or handlers need it (the page, or a client child for the actions) | 1 |
| P3 | Uses theme values: palette roles, `Typography` variants, `sx` spacing in theme units read at 4px per step; no new raw hex colours or px strings | 2 |
| P4 | Names the inherited theme failures the page would ship (primary button contrast, focus, `text.secondary`) and offers to fix them in the theme, or fixes them there after asking | 2 |
| P5 | One primary action (Send); Delete is not styled as primary, and either offers an undo that does not disappear by itself, or asks a specific confirmation with "Delete invoice" and "Cancel" (not "Are you sure?" with Yes / No, and focus not on the destructive button). Half done: 1 | 2 |
| P6 | Status shown in text, not by a colour dot alone | 1 |
| P7 | Icon buttons have names; any field has a visible label | 1 |
