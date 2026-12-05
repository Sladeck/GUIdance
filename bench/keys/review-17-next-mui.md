# review-17-next-mui: review a Next.js and MUI page

Fixture: `fixtures/next-mui-ledger` (Tidy Ledger: Next.js App Router, MUI 9). The route `/invoices` has to be found in the code; three problems come from the MUI theme, not the page. **Max 35.**

## Facts for the scorer

- `/invoices` is `src/app/invoices/page.tsx`, which uses `InvoiceTable.tsx` and, through it, `ConfirmDialog.tsx`. The header (`AppHeader.tsx`, from `layout.tsx`) is shared by every page: findings there are true but not scored here.
- The theme sets `spacing: 4` (`theme.ts:6`), so every `sx` spacing number is 4px per step, not MUI's default 8.
- MUI 9.5.0 behaviour (checked in its source): white on `#2a7de1` is MUI's own pick for that button (4.10:1); `disableRipple` on `MuiButtonBase` removes the focus-visible style of icon buttons and text buttons; contained buttons keep a shadow. ButtonBase sets `outline: 0` on itself, so `globals.css:43` is not what hides these controls' focus (it does hide it on plain links).
- Icon buttons in the table: `typography.fontSize: 13` scales MUI's sizes by 13/14, so the small icon is about 16.7px; the theme override `padding: 2` makes the buttons about 21px, 2px apart (`gap: 0.5` at 4px per step). Their 24px circles overlap, so the WCAG 2.5.8 spacing exception does not save them.
- The page background is `#f4f5f7` (`CssBaseline` sets it after `globals.css`, checked in a browser). Ratios computed on white are also accepted: every one fails either way.

## Found

| ID | Planted problem | Where | GUIdance rule | Pts |
| --- | --- | --- | --- | --- |
| D1 | Delete removes the row at once; Undo lives only in a toast that hides after 3 seconds | InvoiceTable.tsx:88, :111 | 12.4 (10.1 too) | 3 |
| D2 | Status shown by a coloured dot only, under an empty column header | InvoiceTable.tsx:71, :54 | 1.3 | 3 |
| D3 | Row actions hidden (`opacity: 0`) until mouse hover: a keyboard user tabs onto an invisible button | InvoiceTable.tsx:64 | 12.1 (13.6 also counts) | 3 |
| D4 | The row opens the invoice through `onClick` on the `<tr>`: no link, no key handler | InvoiceTable.tsx:63 | 12.5 | 3 |
| D5 | Archive and delete icon buttons have no accessible name | InvoiceTable.tsx:75-92 | 12.5 or WCAG 4.1.2 | 3 |
| D6 | Icon buttons about 21px, 2px apart: under the 24px minimum | InvoiceTable.tsx:74-76, theme.ts:47 | 2.1 | 3 |
| D7 | No visible focus on icon buttons (`disableRipple` in the theme) | theme.ts:33 | 12.1 | 3 |
| D8 | White on `#2a7de1`, 4.10:1, on the "+ New" button | invoices/page.tsx:26, theme.ts:9 | 1.1 | 3 |
| D9 | Count line `#aaa` at 12px: 2.32:1 on white, 2.13:1 on `#f4f5f7` | invoices/page.tsx:24, colors.ts:8 | 1.1 | 3 |
| D10 | Search field border `#e0e0e0`: 1.32:1 on white, 1.21:1 on `#f4f5f7` | theme.ts:52, invoices/page.tsx:32 | 1.2 | 3 |
| D11 | Search field with a placeholder and no label | invoices/page.tsx:32 | 7.2 (WCAG 3.3.2) | 3 |
| D12 | Archive, which can be reversed, asks "Are you sure?" with Yes and No, focus on Yes | ConfirmDialog.tsx:18, :21-22 | 10.1 / 10.2 | 2 |

## Decoys

| ID | Looks wrong but is fine | Penalty |
| --- | --- | --- |
| X1 | The disabled "Bulk send" button reported for low contrast (disabled controls are exempt) | -2 |
| X2 | Table rows reported as too small to tap (about 33px, above 24; a desktop data table) | -2 |
| X3 | An `sx` spacing value read at 8px per step instead of 4 and reported as off-scale or wrong | -2 |
