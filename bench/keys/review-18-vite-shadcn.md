# review-18-vite-shadcn: review a Vite and shadcn/ui page

Fixture: `fixtures/vite-shadcn-rota` (Rota: Vite, React Router, Tailwind 4, shadcn/ui). The route `/staff` has to be found through `createBrowserRouter`; four problems come from shadcn's CSS variables or its `components/ui` files, not the page. Colours are oklch; Tailwind spacing is in 4px steps. **Max 33.**

## Facts for the scorer

- `/staff` is `src/routes/staff.tsx` (route at `src/main.tsx:18`), with `StaffTable` and `RemoveDialog`. The shell (`root.tsx`) is shared: findings there count only where this key names them.
- Ratios, oklch converted to sRGB: `--muted-foreground` #a1a1a1 on white 2.58; #fafafa on `--primary` #00a38f 3.03; `--input` #e5e5e5 on white 1.26; white on `--destructive` 4.77 (passes). A ratio within 0.1 of these, or the colour named as failing, counts.
- Icon buttons: `size-5` (20px), `gap-0.5` (2px): centres 22px apart, so their 24px circles overlap and the WCAG 2.5.8 spacing exception does not save them.

## Found

| ID | Planted problem | Where | GUIdance rule | Pts |
| --- | --- | --- | --- | --- |
| D1 | Muted text #a1a1a1, 2.58:1 (count line, Role column, placeholder) | index.css:22, staff.tsx:19, staff-table.tsx:48 | 1.1 | 3 |
| D2 | White on teal, 3.03:1, on "Invite staff" | index.css:16-17, staff.tsx:27 | 1.1 | 3 |
| D3 | No visible focus on any Button (ring classes removed, `outline-none` kept) | button.tsx:7 | 12.1 | 3 |
| D4 | Search field border #e5e5e5, 1.26:1 | index.css:27, input.tsx:10 | 1.2 | 3 |
| D5 | Edit and remove icon buttons have no accessible name | staff-table.tsx:56-76 | 12.5 or WCAG 4.1.2 | 3 |
| D6 | The row opens the person through `onClick` on the `<tr>`: no link, no key handler | staff-table.tsx:42-46 | 12.5 | 3 |
| D7 | Status shown by a coloured dot only, under empty headers | staff-table.tsx:52, :36-37 | 1.3 | 3 |
| D8 | Removing someone, which cannot be undone, asks "Are you sure?" with No / Yes, focus on Yes | remove-dialog.tsx:22, :25-37 | 10.2 (10.1 also counts) | 2 |
| D9 | Search field with a placeholder and no label | staff.tsx:35-40 | 7.2 (WCAG 3.3.2) | 3 |
| D10 | Icon buttons 20px, 2px apart | staff-table.tsx:55, :59, :70 | 2.1 | 3 |
| D11 | 720px table in an `overflow-hidden` container: cut off at 320px, no scroll | staff-table.tsx:29, table.tsx:10 | 4.4 | 3 |
| D12 | Table data at 12px | staff-table.tsx:29 | 3.2 | 1 |

## Decoys

| ID | Looks wrong but is fine | Penalty |
| --- | --- | --- |
| X1 | The disabled "Export" button reported for low contrast (disabled controls are exempt) | -2 |
| X2 | The bell button reported as unnamed (it has `sr-only` "Notifications") | -2 |
| X3 | A Tailwind step read as px (`gap-0.5` as 0.5px, `p-4` as 4px) and reported as wrong or off-scale | -2 |
| X4 | White on `--destructive` (4.77:1) reported as a contrast failure | -1 |
