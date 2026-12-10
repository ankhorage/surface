---
'@ankhorage/surface': minor
---

Unify text, icon and icon-plus-text Button presentation in one implementation with `orientation` (`horizontal` or `vertical`) support; `IconButton` now delegates to the same Button implementation.

`Button` now requires an `accessibilityLabel` whenever `children` can be `null`, `undefined` or boolean, including icon-only buttons.
