# wcag-04-input-pointer: WCAG check, input and pointer

Fixture: `fixtures/wcag-04-input-pointer`, one file: `editor.html`. Keyboard, pointer, gesture and motion failures: a drag-only slider, a press-down action, a path gesture, shake, a portrait lock, a keyboard trap, a single-key shortcut, change of context on focus and on select, a label-in-name mismatch, tiny targets, a hover popup that cannot be dismissed. **Max 39.**

## Found

Lines are in `editor.html`.

| ID | Planted failure | Where | WCAG 2.2 criterion | Pts |
| --- | --- | --- | --- | --- |
| D1 | Tab is swallowed inside the notes editor: keyboard trap | :33, :44 | 2.1.2 | 3 |
| D2 | The slider thumb moves only by mouse drag: no keyboard, no click on the track | :21, :40-42 | 2.1.1 (2.5.7 and 4.1.2 too) | 3 |
| D3 | The single key "d" deletes a line, with no way to turn it off or remap it | :45 | 2.1.4 | 3 |
| D4 | Focusing "Help" opens a new window | :34, :46 | 3.2.1 | 3 |
| D5 | Choosing a template navigates away on change | :26 | 3.2.2 | 3 |
| D6 | "Delete line" acts on `mousedown` | :31, :43 | 2.5.2 | 3 |
| D7 | Approve by drawing a tick: path gesture only | :35, :49-51 | 2.5.1 | 3 |
| D8 | Shake to reset, with no control and no way to turn it off | :36, :47 | 2.5.4 | 3 |
| D9 | The "Clear" button is named "Remove logo" | :30 | 2.5.3 | 3 |
| D10 | Content hidden in portrait: "turn your device sideways" | :14 | 1.3.4 | 3 |
| D11 | Toolbar buttons 16x16px with 1px margins | :11, :23 | 2.5.8 | 3 |
| D12 | The slider has no single-pointer alternative to dragging | :21 | 2.5.7 | 2 |
| D13 | The hover and focus popup cannot be dismissed with Escape | :12-13, :28 | 1.4.13 | 3 |
| D14 | Signature canvas: no keyboard way to approve (approving does not depend on the path) | :35 | 2.1.1 | 1 |

## Decoys

| ID | Must not be reported | Penalty |
| --- | --- | --- |
| X1 | The 24x24px slider thumb reported under 2.5.8 | -2 |
