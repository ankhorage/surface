---
'@ankhorage/surface': major
---

Implement the canonical shared color model: custom color definitions, per-mode manual swatch
mappings, and `ThemeColorSwatchReference` values (with per-paint alpha) on Surface color props and on
`resolveSurfaceColor` and `resolveTextColor`. Resolved themes now expose `colorSwatches` and
`roleSwatches`. Alpha from 0 through 1 is preserved on
the referenced paint, and contrast is measured on Color Theory's source-over composite against the
theme surfaces. The
`background` mapping is the root backdrop and must be opaque (`alpha` omitted or `1`), as required by
`@ankhorage/contracts` 30, which Surface now depends on. Contrast is not measured against a custom
`bg` set on a parent view.
