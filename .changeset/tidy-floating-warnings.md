---
"@nemo-ui/ui": patch
---

Eliminate React warnings from floating, menu, and radio components: measure floating position in `useLayoutEffect` (no `act(...)` warnings or position flash), pass explicit keys when cloning flattened `Menu` children, keep `Radio` inside `RadioGroup` always controlled to avoid the uncontrolled-to-controlled transition, and pass `onChange` mocks in controlled `Checkbox`/`Switch` tests.
