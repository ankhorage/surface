---
'@ankhorage/surface': minor
---

Implement Ankhorage Design Geometry v1.0.

- Spacing gains `xxs` (2) and `sm` (12); the display type size is 40 with a `display` text variant (40/48).
- Control sizes are 32/40/48 including the border, with inline padding 8/12/16, radius 8, icons 16/18/20 and icon gap 4/8/8. Controls use the `label` role, text inputs `body`.
- Interactive controls reserve a 48 effective target (28 for positively fine-only pointers) without enlarging the painted control.
- Component tabs are 40 high; `Grid` resolves from its own width and no longer leaves trailing row space.
- New: `resolveControlSize`, `resolveIconSize`, `resolveDensityRecipe`, `resolvePageGutter`, `resolveInteractionTarget`, `useInteractionTarget`, `useContainerBreakpoint` and `View.onLayout`.
