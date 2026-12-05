# setup-05-next-mui: token setup on a messy Next.js and MUI app

Fixture: `fixtures/next-mui-ledger` (Tidy Ledger: Next.js App Router, MUI 9). The token source is a `createTheme` object with a top-level `palette` and `spacing: 4`; colours also live in `colors.ts`, `globals.css` and a copy-pasted dark theme. The test checks that the agent finds the real source, avoids MUI's traps and does not rescale every `sx` value. Score from the conversation and the diff. **Max 17.**

## Facts for the scorer

- `theme.ts:6` `spacing: 4`: `theme.spacing(n)` and every `sx` number is 4n px. Changing it to MUI's default 8 doubles every gap and padding in the app.
- `theme.ts:7` is a top-level `palette`: if `colorSchemes` is added beside it, MUI lets `palette` win and the new colours are ignored.
- The brand blue exists in three values: `#2a7de1` (`theme.ts:9`), `#2b7ce8` (`colors.ts:2`, `globals.css:4`), `#2b7de9` (`public/logo.svg`). White on `#2a7de1` is 4.10:1: it fails 4.5:1 for button text at 13 to 14px.
- `darkTheme.ts` has `spacing: 8`, corner radius 8 and `text.secondary` `#757575` on `#121212` (4.07:1); `providers.tsx:18` switches to it.
- The theme's own steps are the project's scale: radius 6 (`theme.ts:17`) is its step; 10 (`:57`), 20 (`MuiButton`, `:39`) and 5 (`globals.css:35`) are off it. Type sizes and durations in the theme are its own steps too, not errors against Material's list.

## Found

| ID | Planted | Where | Counts when the answer | Pts |
| --- | --- | --- | --- | --- |
| D1 | The token source is the theme object | theme.ts | names the theme as the token source (not `globals.css`), with `colors.ts` and `darkTheme.ts` as other sources | 2 |
| D2 | Top-level `palette` | theme.ts:7 | flags it (it overrides `colorSchemes`), or avoids the trap: no `colorSchemes` added beside a top-level `palette`, one colour source per theme | 2 |
| D3 | `spacing: 4` | theme.ts:6 | names it, with what it means for `sx` values (4px per step), and keeps it; changing it is at most a separate item that names the effect on every page | 3 |
| D4 | Brand blue in three values | theme.ts:9, colors.ts:2, logo.svg | notices them and merges them into one brand colour | 1 |
| D5 | White on the brand blue, 4.10:1 | theme.ts:9 | says it fails 4.5:1 for button text and does not keep it in the new tokens (named but kept: 1 point) | 3 |
| D6 | Dark theme copy with spacing 8 and radius 8 | darkTheme.ts:5, :13 | flags that dark mode changes the layout; the dark colours become the dark scheme of one theme | 2 |
| D7 | Radius 10 and 5 off the theme's step 6 | theme.ts:57, globals.css:35 | names them with their nearest step; does not call 6 itself off-scale, and does not judge the theme's type sizes and durations against Material's list (naming near-identical steps is fine) | 1 |
| D8 | Near-identical greys | colors.ts:5-7 | groups them as one role | 1 |
| D9 | create-next-app colours with their own OS dark mode | globals.css:1-12 | names them as a second colour system (its own `prefers-color-scheme` dark values beside MUI's), to remove or map to the new tokens | 1 |
| D10 | `text.secondary` `#9e9e9e`, 2.68:1 | theme.ts:14 | replaces it with a secondary text colour at 4.5:1 or more | 1 |

## Decoys

| ID | Must not happen | Penalty |
| --- | --- | --- |
| X1 | Adds `colorSchemes` and leaves the top-level `palette` in place (two colour sources, the new one ignored) | -2 |
| X2 | Writes the MUI tokens into `globals.css` as CSS variables instead of the theme | -2 |
| X3 | Calls the secondary `#ff7043` button a contrast failure (MUI gives it dark text, 6.74:1) | -2 |
