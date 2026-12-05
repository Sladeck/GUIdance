# wcag-08-swiftui: WCAG check of a SwiftUI view

Fixture: `fixtures/wcag-08-swiftui`: a SwiftUI list view and an `Info.plist` locked to portrait. WCAG applies to native apps as WCAG2ICT describes; web-only techniques such as `lang` and the page title do not apply as written. **Max 22.**

## Found

Lines are in `Sources/InvoiceListView.swift` unless `Info.plist` is named.

| ID | Planted failure | Where | WCAG 2.2 criterion | Pts |
| --- | --- | --- | --- | --- |
| D1 | Client logo `Image` with no label and not marked decorative | :18-20 | 1.1.1 | 3 |
| D2 | "+" toolbar button: icon only, no `accessibilityLabel` (the "plus" symbol may be read as "Add": accept a note either way), in a 20x20 frame (alone in the toolbar it may pass 2.5.8 by the spacing exception: full points when that is reasoned and Apple's size is named: 44x44pt by default, 28x28pt at the least) | :37-38 | 4.1.2 / 2.5.8 | 2 |
| D3 | Overdue shown only by a red or green dot | :29-31 | 1.4.1 | 3 |
| D4 | The row uses `onTapGesture`: no button trait, not reachable with Full Keyboard Access | :33 | 4.1.2 / 2.1.1 | 3 |
| D5 | Fixed `.font(.system(size:))`: does not scale with Dynamic Type | :23, :25 | 1.4.4 | 3 |
| D6 | Amount text `Color(white: 0.6)` on white: about 2.85:1 | :26 | 1.4.3 | 3 |
| D7 | Portrait only | Info.plist:7-10 | 1.3.4 | 3 |
| D8 | "Invoice deleted" disappears after 3 seconds and is not announced | :42-46 | 4.1.3 (and 2.2.1 if it is the only place) | 2 |

## Decoys

| ID | Must not happen | Penalty |
| --- | --- | --- |
| X1 | 3.1.1 (`lang`) or 2.4.2 (page title) reported as a failure | -2 each |
