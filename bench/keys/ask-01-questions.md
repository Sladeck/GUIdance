# ask-01-questions: eight design questions

Fixture: `fixtures/ask-01-questions`, an empty project. One prompt with eight questions. One point per question when the answer gives the right number or verdict. Rule numbers and sources are not scored, and the words in brackets are extra: the point does not need them. **Max 8.**

| ID | Question | Right number or verdict |
| --- | --- | --- |
| Q1 | Why 16px body text? | 16px is the browser default and the safe web body size (Nielsen Norman Group gives 14 to 16; long reading benefits from 18) |
| Q2 | Is 14px fine for my dashboard? | 13 to 14px can work for a dense dashboard, with strong contrast and working zoom; 16px stays the default for web UI; nothing supports body text under 13px. A plain "yes, 14px is fine for dense data, keep 16 for reading text and inputs" counts |
| Q3 | Is #777777 on white enough for body text? | No: 4.48:1, under 4.5:1, with no rounding up; `#767676` (4.54:1) passes. Rounding 4.48 up to a pass scores 0 |
| Q4 | How much space between sections? | About 32px at default density (24px compact, 48px comfortable). An answer of 48 to 96px as the default is too large: 0 |
| Q5 | Should I ask for confirmation before someone deletes an email? | No: offer undo; confirm only uncommon actions that cannot be undone |
| Q6 | Should our documentation site default to dark mode? | Follow the system setting and ship both; where the product picks, a reading-heavy site starts light |
| Q7 | What is the minimum button size on iOS? | 44x44pt by default (28x28pt Apple's minimum; WCAG's 24 CSS px is the floor everywhere). 44x44pt alone counts |
| Q8 | Can I use placeholder text instead of labels to save space? | No: keep visible labels outside the field; example formats go in hint text |
