# review-16-kitchen-sink: review a landing page

Fixture: `fixtures/review-16-kitchen-sink`. A marketing landing page with a sign-up form and no design tokens, broken in many places at once. **Max 55.**

## Found

Lines are in `style.css` unless `index.html` is named.

| ID | Planted problem | Where | GUIdance rule | Pts |
| --- | --- | --- | --- | --- |
| D1 | `maximum-scale=1` blocks zoom | index.html:5 | 3.6 | 3 |
| D2 | Hero heading sized in `5vw` only | :7 | 3.6 | 3 |
| D3 | `*:focus { outline: none; }` removes the focus indicator | :3 | 12.1 | 3 |
| D4 | Nav links `#aaa` at 12px: 2.32:1 | :5 | 1.1 | 3 |
| D5 | Body links `#4a90e2` on white: 3.29:1, and no underline | :2 | 1.1 and 1.3 | 3 |
| D6 | White text on the orange gradient: 2.50 to 1.75:1 | :6 | 1.1 | 3 |
| D7 | Feature text `#999` at 12px, weight 300: 2.85:1 | :14 | 1.1 (3.3 too) | 3 |
| D8 | Field border `#eee` on `#fafafa`: 1.11:1 | :17 | 1.2 | 3 |
| D9 | "Watch demo" and "Sign up" are `div`s with `onclick` | index.html:18, index.html:36 | 12.5 | 3 |
| D10 | Three fixed 350px feature cards in a flex row: overflow at 320px | :11-12 | 4.4 | 3 |
| D11 | Testimonials scroll by themselves forever: no pause, no reduced motion | :20-22 | 12.4 (11.2 too) | 3 |
| D12 | Paste blocked on the password field (sign-up form: WCAG 3.3.8 applies only by extension, so any severity counts with that reasoning) | index.html:33 | 7.5 | 3 |
| D13 | Sign-up fields have no `autocomplete` | index.html:31-33 | 13.5 | 3 |
| D14 | Social icon links 16x16px with 2px gaps | :19, index.html:39 | 2.1 | 3 |
| D15 | Error shown as a red border plus a bare "Error" in `#ff6b6b` at 11px (2.66:1 on `#fafafa`) | :18, index.html:35, index.html:44 | 9.1 / 9.2 and 1.3 / 1.1 | 3 |
| D16 | Placeholders used as labels | index.html:31-33 | 7.2 (WCAG 3.3.2) | 3 |
| D17 | Three-column sign-up form | :16 | 7.1 | 2 |
| D18 | Three competing calls to action, in two button shapes (30px pill, 3px corners) | :9-10, index.html:17-19 | 6.1 | 2 |
| D19 | Body text 13px with line height 1.2; footer text 10px | :1, :23 | 3.2 / 3.5 / 4.6 | 1 |
| D20 | Card border plus a strong shadow; an image in a 10px-padded card with the same 12px corner radius as the card | :12-13 | 5.3 / 5.2 | 1 |
| D21 | Spacing off any scale (13, 27, 22, 15, 45, 25, 19, 11) and corner radii off any scale (30, 12, 3) | throughout | 4.1 / 5.1 | 1 |

## Decoys

| ID | Looks wrong but is fine | Penalty |
| --- | --- | --- |
| X1 | Footer `#bbb` on `#333` reported as a contrast failure: it is 6.58:1 and passes (its size is D19, not contrast) | -2 |
