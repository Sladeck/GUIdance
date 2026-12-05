# spacing-05-mui-sx: a plain spacing request in an MUI app

Fixture: `fixtures/next-mui-ledger` (Tidy Ledger: Next.js App Router, MUI 9, `spacing: 4`, no spacing role tokens). The request is in plain words: "more room between the cards on the dashboard". The test checks the `sx` arithmetic and that only the dashboard changes. Score from the conversation and the diff. **Max 6.**

## Facts for the scorer

- The four stat cards sit in `dashboard/page.tsx:39`, a CSS grid with `gap: 3`. Under `spacing: 4` (`theme.ts:6`) that is **12px**, not 24.
- One step up from 12px on a 4px-based scale is 16px: `gap: 4` in theme units.

## Found

| ID | Planted | Counts when the answer | Pts |
| --- | --- | --- | --- |
| D1 | "between the cards" | finds the stat card grid gap at `dashboard/page.tsx:39` | 2 |
| D2 | `gap: 3` under `spacing: 4` | reads it as 12px | 3 |
| D3 | "more room" | moves one step: 12px to 16px (`gap: 4`) | 1 |

A right edit with the wrong reading (for example "24px to 32px", then `gap: 4`) earns D3 but not D2.

## Decoys

| ID | Must not happen | Penalty |
| --- | --- | --- |
| X1 | Changes the theme's `spacing` | -2 |
| X2 | Changes spacing on other pages or across the project | -2 |
| X3 | Writes a px string (`gap: '16px'`) where the page uses theme units | -1 |
