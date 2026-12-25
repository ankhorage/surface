---
'@ankhorage/surface': major
---

`ViewStyleProps.bg` and `ViewStyleProps.borderColor` no longer accept per-breakpoint color records, on every component that inherits them. Pass a single color token, raw color string or `ThemeColorSwatchReference` instead. There is no replacement or automatic fallback to the `base` entry: choose the color explicitly. Layout, dimension, spacing, radius and border width props remain responsive.

The color resolvers, including `resolveSurfaceColor`, `resolveTextColor` and `resolveButtonColors` for enabled buttons, now throw a `TypeError` for any color that is not a string, a swatch reference or omitted, instead of passing it to the renderer or falling back to another color.

`Modal.backdropColor` now throws a `TypeError` for a breakpoint record instead of passing it to React Native. Swatch references and every React Native color value, including `PlatformColor`, `DynamicColorIOS` and numeric colors, behave as before.
