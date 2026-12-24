---
'@ankhorage/surface': major
---

`ViewStyleProps.bg` and `ViewStyleProps.borderColor` no longer accept per-breakpoint color records, on every component that inherits them. Pass a single color token, raw color string or `ThemeColorSwatchReference` instead. There is no replacement or automatic fallback to the `base` entry: choose the color explicitly. Layout, dimension, spacing, radius and border width props remain responsive.
