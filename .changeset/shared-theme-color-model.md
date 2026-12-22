---
'@ankhorage/surface': minor
---

Implement the canonical shared color model: custom color definitions, per-mode manual swatch
mappings, and `ThemeColorSwatchReference` values (with per-paint alpha) on Surface color props and on
`resolveSurfaceColor` and `resolveTextColor`. Resolved themes now expose `colorSwatches` and
`roleSwatches`. Translucent alpha is rendered for paints and for `border`/`divider` mappings;
translucent role colors and translucent contrast-bearing mappings throw until Color Theory provides
alpha composition.
