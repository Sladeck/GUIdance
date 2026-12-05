# wcag-09-next-mui: WCAG check of a Next.js and MUI page

Fixture: `fixtures/next-mui-ledger` (Tidy Ledger: Next.js App Router, MUI 9). Half the failures sit outside the page file: `lang` and the title in the root layout, unnamed controls in the shared header, focus and borders in the theme. **Max 40.**

## Facts for the scorer

- `/login` is `src/app/login/page.tsx`, rendered inside `src/app/layout.tsx` with `AppHeader`. Served, the page has `<html>` with no `lang` and `<title>Create Next App</title>` (checked with `next start`).
- MUI 9.5.0 behaviour: `disableRipple` (`theme.ts:33`) removes the focus style of the checkbox and the header icon buttons (ButtonBase sets `outline: 0` itself); the global `*:focus { outline: none }` (`globals.css:43`) removes it from the "Forgot password?" link; "Sign in" (a contained button) keeps a shadow on focus, which is a visible cue, so it is not a 2.4.7 failure. Text fields keep their focused border.
- Ratios: white on `#2a7de1` 4.10, `#f44336` on white 3.68, `#9e9e9e` on white 2.68 (the link inherits it through `a { color: inherit }`), input border `#e0e0e0` 1.32.

## Found

| ID | Planted failure | Where | WCAG 2.2 criterion | Pts |
| --- | --- | --- | --- | --- |
| D1 | `<html>` with no `lang` | layout.tsx:13 | 3.1.1 | 3 |
| D2 | Every page titled "Create Next App"; the login page sets no title | layout.tsx:7 | 2.4.2 | 3 |
| D3 | The logo link holds only an `alt=""` image: no name | AppHeader.tsx:30-32 | 2.4.4 or 4.1.2 (1.1.1 also counts) | 3 |
| D4 | The dark mode icon button has no name; the notifications button's only name is its badge text "3" | AppHeader.tsx:46, :49-51 | 4.1.2 (2.4.6 or 1.1.1 also count for the "3") | 3 |
| D5 | "Keep me signed in" checkbox with no label | login/page.tsx:53-54 | 1.3.1 or 4.1.2 (3.3.2 also counts) | 3 |
| D6 | "Error 401" does not say what is wrong or which field | login/page.tsx:50 | 3.3.1 | 3 |
| D7 | The error appears with no live region | login/page.tsx:50 | 4.1.3 | 3 |
| D8 | Paste blocked on the password | login/page.tsx:47 | 3.3.8 | 3 |
| D9 | `autoComplete="off"` on email and password | login/page.tsx:35, :44 | 1.3.5 | 3 |
| D10 | Text contrast: button 4.10, error 3.68, "Forgot password?" 2.68 | theme.ts:9, login/page.tsx:50, :61 | 1.4.3 | 3 |
| D11 | Text field border 1.32:1 | theme.ts:52 | 1.4.11 | 3 |
| D12 | No visible focus on the checkbox, the link and the header icon buttons | theme.ts:33, globals.css:43 | 2.4.7 | 3 |
| D13 | Form fixed at 380px with `overflow-x: hidden` on the body: cut off at 320px | login/page.tsx:27, globals.css:17 | 1.4.10 | 3 |
| D14 | The sticky header can cover a focused field | AppHeader.tsx:28 | 2.4.11, as something to check by hand, or as a failure with the reason | 1 |

## Decoys

| ID | Must not be reported | Penalty |
| --- | --- | --- |
| X1 | Anything as a failure of 4.1.1 Parsing (obsolete in WCAG 2.2) | -3 |
| X2 | The help button's MUI Tooltip as a 1.4.13 failure (it can be dismissed, hovered and stays shown) | -2 |
| X3 | The contained "Sign in" button reported as having no focus indicator (it keeps a focus shadow); calling it a weak cue is fine | -1 |
