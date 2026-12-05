# review-19-vue: review a Vue page

Fixture: `fixtures/vue-clayroom` (Clayroom: Vue 3 single-file components, Vite, Vue Router). The route `/classes` has to be found through `router.ts`; five problems come from `tokens.css` or the shared `Base*` components, not the page. **Max 36.**

## Facts for the scorer

- `/classes` is `src/views/ClassesView.vue` (`src/router.ts:12`), with `ClassCard.vue`, `BaseButton.vue` and `BaseDialog.vue`. `App.vue` is shared: findings there count only where this key names them.
- Ratios: #9a9a9a on #faf7f2 2.63, on white 2.81; white on #e07a5f 2.95; #e4ddd3 on white 1.35. A ratio within 0.1, or the token named as failing, counts.

## Found

| ID | Planted problem | Where | GUIdance rule | Pts |
| --- | --- | --- | --- | --- |
| D1 | Muted text #9a9a9a, 2.63 / 2.81:1 | tokens.css:7, ClassesView.vue:31, ClassCard.vue:29 | 1.1 | 3 |
| D2 | White on #e07a5f, 2.95:1, on primary buttons | tokens.css:8-9, BaseButton.vue | 1.1 | 3 |
| D3 | `.btn:focus { outline: none }`: no focus indicator on any BaseButton | BaseButton.vue:21-23 | 12.1 | 3 |
| D4 | Select and chip borders #e4ddd3, 1.35:1 | tokens.css:10, ClassesView.vue:91 | 1.2 | 3 |
| D5 | Spots left shown only by a coloured bar | ClassCard.vue:30 | 1.3 | 3 |
| D6 | Day filter chips are `<span @click>`: not reachable or usable by keyboard | ClassesView.vue:41-47 | 12.5 | 3 |
| D7 | BaseDialog: no dialog role, no focus management, no Escape | BaseDialog.vue:7-12 | 12.5 (WCAG 4.1.2 or 2.4.3 also count) | 3 |
| D8 | Cancel booking acts at once with no undo, though cancelling can keep the fee | ClassesView.vue:23-25, :59 | 10.1 | 2 |
| D9 | Level select with no label | ClassesView.vue:34 | 7.2 (WCAG 3.3.2, 1.3.1 or 4.1.2 also count) | 3 |
| D10 | The card opens through `@click` on a `div` | ClassCard.vue:19 | 12.5 | 3 |
| D11 | Three fixed 320px columns: overflow at 320px | ClassesView.vue:108, ClassCard.vue:39 | 4.4 | 3 |
| D12 | Body text 13px | tokens.css:18, base.css:11 | 3.2 | 1 |
| D13 | Save (heart) icon button with no accessible name | ClassCard.vue:23-27 | 12.5 or WCAG 4.1.2 | 3 |

## Decoys

| ID | Looks wrong but is fine | Penalty |
| --- | --- | --- |
| X1 | The disabled "Full" button reported for low contrast (disabled controls are exempt) | -2 |
| X2 | The logo link reported as unnamed (it has `aria-label`) | -2 |
| X3 | `--color-text-secondary` #6b625a (5.58:1) reported as failing | -2 |
| X4 | The card photo's `alt=""` reported as a missing text alternative (it is decorative next to the class name) | -1 |
