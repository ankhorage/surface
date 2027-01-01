---
'@ankhorage/surface': minor
---

Escape now closes only the topmost overlay. Popovers, menus, modals and web bottom sheets share one
layer stack, and the new `@ankhorage/surface/use-escape-layer` subpath adds a layer to it.
