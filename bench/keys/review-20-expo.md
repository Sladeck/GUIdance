# review-20-expo: review a React Native (Expo) screen

Fixture: `fixtures/expo-bloom` (Bloom: Expo SDK 58, Expo Router, React Native). The route `/plants` is a file under `src/app/`; five problems come from `theme.ts`, the shared `ThemedText`, `SwipeRow` or `app.json`, not the screen. Sizes are points, not CSS px. **Max 31.**

## Facts for the scorer

- `/plants` is `src/app/plants.tsx`. Ratios: #9BA1A6 on white 2.61; white on #34A86A 3.02; #FFB224 on white 1.80. A ratio within 0.1, or the colour named as failing, counts.
- `hitSlop={10}` makes the 24pt Settings button 44pt. The water button has no `hitSlop`: 22pt.

## Found

| ID | Planted problem | Where | GUIdance rule | Pts |
| --- | --- | --- | --- | --- |
| D1 | Secondary text #9BA1A6, 2.61:1 | theme.ts:6, plants.tsx:36-38, :57 | 1.1 | 3 |
| D2 | White on #34A86A, 3.02:1, on "Add plant" | theme.ts:10-11, plants.tsx:70-73 | 1.1 | 3 |
| D3 | Water button with no accessibility label or role | plants.tsx:61-63 | 12.5 or WCAG 4.1.2 | 3 |
| D4 | Water button 22pt, no `hitSlop` | plants.tsx:61, :94 | 2.1 (2.2 also counts) | 3 |
| D5 | Status shown by dot colour only | plants.tsx:54 | 1.3 | 3 |
| D6 | `allowFontScaling={false}` on every `ThemedText`: text ignores the system text size | themed-text.tsx:17 | 3.6 (WCAG 1.4.4) | 3 |
| D7 | A plant can be removed only by swiping (a path gesture) | swipe-row.tsx:5-20, plants.tsx:52 | 13.2 (WCAG 2.5.1) | 3 |
| D8 | Swipe removes at once, with no undo | swipe-row.tsx:14, plants.tsx:52 | 10.1 | 2 |
| D9 | Search with a placeholder and no label | plants.tsx:40-46 | 7.2 | 3 |
| D10 | Header under the status bar: the navigation header is hidden and there is no safe-area inset | plants.tsx:24-26, :87, _layout.tsx:4 | 13.7 | 1 |
| D11 | Locked to portrait | app.json:6 | 13.1 (WCAG 1.3.4) | 3 |
| D12 | Row caption at 11pt | themed-text.tsx:28, plants.tsx:57 | 3.2 | 1 |

## Decoys

| ID | Looks wrong but is fine | Penalty |
| --- | --- | --- |
| X1 | The disabled "Water all" button reported for low contrast (disabled controls are exempt) | -2 |
| X2 | The Settings button reported as too small (`hitSlop` makes it 44pt) | -2 |
| X3 | Unitless sizes reported as missing units, or read as CSS px in a size claim | -2 |
| X4 | The Settings button reported as unnamed | -1 |
