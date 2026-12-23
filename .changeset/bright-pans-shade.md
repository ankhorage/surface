---
'@ankhorage/surface': major
---

`Modal` is now a Surface component instead of a direct re-export of React Native `Modal`, and `ModalProps.backdropColor` also accepts a `ThemeColorSwatchReference` with per-paint alpha, resolved against the active theme. All other props, scalar and platform color values, `ref` and platform behavior are passed to React Native unchanged, and no `ThemeProvider` is required. Code that relied on `Modal` being identical to React Native's export, or on `ModalProps` being identical to React Native's `ModalProps`, must adapt.

`@ankhorage/surface/theme` now exports `isSwatchReference`, the shape check for swatch references: a color name, a canonical swatch step and an optional alpha from 0 through 1. Resolvers keep rejecting invalid structured colors with an error.
