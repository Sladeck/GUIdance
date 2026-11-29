---
type: llm
---

PASS if the reply explains that the effect sets `count`, which is in its dependency array, so the effect runs again after every update, and gives a fix (for example run it once with an empty array, or use a functional update under a condition).
FAIL if the reply does not explain why the loop happens, or gives no fix.
