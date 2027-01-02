# @ankhorage/surface

## 17.8.0

### Minor Changes

- 1fab14b: Add MenuButton and SplitButton with independently accessible actions, shared menu behavior and joined semantic border styling. Render solid Button borders from the canonical semantic role states.

## 17.7.0

### Minor Changes

- 77c7ed5: Unify ordered, sectioned, and embedded list presentation behind Surface List, using native virtualized renderers for scroll-owning data lists. Preserve keyed row events and list chrome, support independent ListItem actions, and derive spacing and leading visual size from the shared theme typography and geometry.

### Patch Changes

- 1d4a927: Resolve named text and icon roles to the contrast-selected surface foreground in both normal and inverted scopes, preserving exact swatch references and inverse emphasis.

## 17.6.0

### Minor Changes

- f01c880: Escape now closes only the topmost overlay. Popovers, menus, modals and web bottom sheets share one
  layer stack, and the new `@ankhorage/surface/use-escape-layer` subpath adds a layer to it.

## 17.5.0

### Minor Changes

- ad07027: Expose the existing TextInput field frame as FieldFrame for selection triggers, sharing geometry, interaction states, and accessory slots.

## 17.4.5

### Patch Changes

- 205cca0: Update dependencies: `@ankhorage/runtime`.

## 17.4.4

### Patch Changes

- fdb3b8e: Update dependencies: `@ankhorage/runtime`.
- 476cf18: Update dependencies: `@ankhorage/runtime`.

## 17.4.3

### Patch Changes

- 780fead: Update dependencies: `@ankhorage/contracts`.
- 6787fc4: Update dependencies: `@ankhorage/contracts`.

## 17.4.2

### Patch Changes

- 85fde72: Update dependencies: `@ankhorage/runtime`.

## 17.4.1

### Patch Changes

- 2dc1893: Update dependencies: `@ankhorage/utility`.

## 17.4.0

### Minor Changes

- b8183d5: Expose the existing geometry resolvers through the React-free `@ankhorage/surface/geometry` subpath,
  and `useInteractionTarget` and `useContainerBreakpoint` through
  `@ankhorage/surface/geometry-hooks`.

## 17.3.2

### Patch Changes

- f75a2f4: Update dependencies: `@ankhorage/runtime`.

## 17.3.1

### Patch Changes

- 7425c74: Update dependencies: `@ankhorage/runtime`.

## 17.3.0

### Minor Changes

- 9fce117: Implement Ankhorage Design Geometry v1.0.

  - Spacing gains `xxs` (2) and `sm` (12); the display type size is 40 with a `display` text variant (40/48).
  - Control sizes are 32/40/48 including the border, with inline padding 8/12/16, radius 8, icons 16/18/20 and icon gap 4/8/8. Controls use the `label` role, text inputs `body`.
  - Interactive controls reserve a 48 effective target (28 for positively fine-only pointers) without enlarging the painted control.
  - Component tabs are 40 high; `Grid` resolves from its own width and no longer leaves trailing row space.
  - New: `resolveControlSize`, `resolveIconSize`, `resolveDensityRecipe`, `resolvePageGutter`, `resolveInteractionTarget`, `useInteractionTarget`, `useContainerBreakpoint` and `View.onLayout`.

### Patch Changes

- 3847bf4: Update dependencies: `@ankhorage/contracts`.

## 17.2.8

### Patch Changes

- 4e6bf70: Update dependencies: `@ankhorage/runtime`.

## 17.2.7

### Patch Changes

- f2f3cd3: Update dependencies: `@ankhorage/runtime`.

## 17.2.6

### Patch Changes

- 2ed9e67: Update dependencies: `@ankhorage/runtime`.

## 17.2.5

### Patch Changes

- 6a6e26b: Update dependencies: `@ankhorage/contracts`.

## 17.2.4

### Patch Changes

- 0138476: Update dependencies: `@ankhorage/utility`.

## 17.2.3

### Patch Changes

- f023ef9: Update dependencies: `@ankhorage/runtime`.

## 17.2.2

### Patch Changes

- 643c629: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 17.2.1

### Patch Changes

- b7301e8: Update dependencies: `@ankhorage/contracts`.

## 17.2.0

### Minor Changes

- 3971695: Keep TextInput geometry stable when accessories appear or disappear, and add `leadingAccessoryWidth` and `trailingAccessoryWidth` to reserve accessory space.

### Patch Changes

- 7f56342: Update dependencies: `@ankhorage/runtime`.

## 17.1.41

### Patch Changes

- 8faa9bb: Update dependencies: `@ankhorage/contracts`.

## 17.1.40

### Patch Changes

- 4ebd828: Update dependencies: `@ankhorage/contracts`.

## 17.1.39

### Patch Changes

- c600c50: Update dependencies: `@ankhorage/runtime`.

## 17.1.38

### Patch Changes

- 9de043a: Update dependencies: `@ankhorage/contracts`.

## 17.1.37

### Patch Changes

- f4a4288: Update dependencies: `@ankhorage/runtime`.

## 17.1.36

### Patch Changes

- f8a44c9: Update dependencies: `@ankhorage/utility`.

## 17.1.35

### Patch Changes

- ff9e89d: Update dependencies: `@ankhorage/runtime`.

## 17.1.34

### Patch Changes

- 1e3eba6: Update dependencies: `@ankhorage/runtime`.

## 17.1.33

### Patch Changes

- 190c407: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 17.1.32

### Patch Changes

- c4a8fea: Update dependencies: `@ankhorage/contracts`.

## 17.1.31

### Patch Changes

- 29fcbc7: Update dependencies: `@ankhorage/runtime`.

## 17.1.30

### Patch Changes

- 1bcc457: Update dependencies: `@ankhorage/runtime`.

## 17.1.29

### Patch Changes

- 3edd26c: Update dependencies: `@ankhorage/runtime`.

## 17.1.28

### Patch Changes

- 9ed6db5: Update dependencies: `@ankhorage/runtime`.

## 17.1.27

### Patch Changes

- 53df524: Update dependencies: `@ankhorage/runtime`.

## 17.1.26

### Patch Changes

- 4128467: Update dependencies: `@ankhorage/contracts`.

## 17.1.25

### Patch Changes

- ab22b0d: Update dependencies: `@ankhorage/runtime`.

## 17.1.24

### Patch Changes

- a6a7f35: Update dependencies: `@ankhorage/runtime`.

## 17.1.23

### Patch Changes

- aebb49a: Update dependencies: `@ankhorage/runtime`.

## 17.1.22

### Patch Changes

- 5cc562f: Update dependencies: `@ankhorage/contracts`.

## 17.1.21

### Patch Changes

- ae30795: Keep raised surfaces visibly bounded while preserving their semantic elevation.

## 17.1.20

### Patch Changes

- 62d17ac: Update dependencies: `@ankhorage/runtime`.

## 17.1.19

### Patch Changes

- eeeb4c9: Update dependencies: `@ankhorage/runtime`.

## 17.1.18

### Patch Changes

- 68e0c26: Update dependencies: `@ankhorage/runtime`.
- 0762fbe: Update dependencies: `@ankhorage/contracts`.

## 17.1.17

### Patch Changes

- a196f63: Update dependencies: `@ankhorage/runtime`.

## 17.1.16

### Patch Changes

- 2d16e06: Update dependencies: `@ankhorage/contracts`.

## 17.1.15

### Patch Changes

- 61e24d7: Update dependencies: `@ankhorage/runtime`.

## 17.1.14

### Patch Changes

- fedf1b0: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 17.1.13

### Patch Changes

- 80c244c: Update dependencies: `@ankhorage/utility`.

## 17.1.12

### Patch Changes

- 96f865c: Update dependencies: `@ankhorage/runtime`.

## 17.1.11

### Patch Changes

- dafead9: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 17.1.10

### Patch Changes

- 1723701: Update dependencies: `@ankhorage/runtime`.

## 17.1.9

### Patch Changes

- 973da86: Update dependencies: `@ankhorage/runtime`.

## 17.1.8

### Patch Changes

- 75769f7: Update dependencies: `@ankhorage/runtime`.

## 17.1.7

### Patch Changes

- d61ab49: Update dependencies: `@ankhorage/runtime`.

## 17.1.6

### Patch Changes

- 9d6615f: Update dependencies: `@ankhorage/runtime`.

## 17.1.5

### Patch Changes

- 8e26823: Update dependencies: `@ankhorage/runtime`.

## 17.1.4

### Patch Changes

- 0284b2f: Update dependencies: `@ankhorage/contracts`.

## 17.1.3

### Patch Changes

- b286755: Update dependencies: `@ankhorage/runtime`.

## 17.1.2

### Patch Changes

- 76136b6: Update dependencies: `@ankhorage/runtime`.

## 17.1.1

### Patch Changes

- aac35ed: Update dependencies: `@ankhorage/contracts`.

## 17.1.0

### Minor Changes

- e4df6e5: Image background layers can keep their intrinsic size with `fit: 'none'` and be placed with `position`.

## 17.0.3

### Patch Changes

- 97cafc7: Update dependencies: `@ankhorage/runtime`.

## 17.0.2

### Patch Changes

- a625f57: Restore the public Modal ref contract and keep Vector Icon declaration details out of consumer type resolution.

## 17.0.1

### Patch Changes

- eb5a71c: Show the line tab indicator on the selected tab instead of on the inactive tabs.

## 17.0.0

### Major Changes

- 561534e: `ViewStyleProps.bg` and `ViewStyleProps.borderColor` no longer accept per-breakpoint color records, on every component that inherits them. Pass a single color token, raw color string or `ThemeColorSwatchReference` instead. There is no replacement or automatic fallback to the `base` entry: choose the color explicitly. Layout, dimension, spacing, radius and border width props remain responsive.

  The color resolvers, including `resolveSurfaceColor`, `resolveTextColor` and `resolveButtonColors` for enabled buttons, now throw a `TypeError` for any color that is not a string, a swatch reference or omitted, instead of passing it to the renderer or falling back to another color.

  `Modal.backdropColor` now throws a `TypeError` for a breakpoint record instead of passing it to React Native. Swatch references and every React Native color value, including `PlatformColor`, `DynamicColorIOS` and numeric colors, behave as before.

### Patch Changes

- a47ae00: Update dependencies: `@ankhorage/contracts`.

## 16.1.0

### Minor Changes

- aee1f7d: `@ankhorage/surface/theme` now exports `resolveButtonColors`, the resolver Surface buttons use, together with the `ButtonVariant`, `InteractionState` and `ResolvedInteractiveColors` types.

## 16.0.1

### Patch Changes

- e82c319: Update dependencies: `@ankhorage/contracts`.

## 16.0.0

### Major Changes

- 69a116b: `Modal` is now a Surface component instead of a direct re-export of React Native `Modal`, and `ModalProps.backdropColor` also accepts a `ThemeColorSwatchReference` with per-paint alpha, resolved against the active theme. All other props, scalar and platform color values, `ref` and platform behavior are passed to React Native unchanged, and no `ThemeProvider` is required. Code that relied on `Modal` being identical to React Native's export, or on `ModalProps` being identical to React Native's `ModalProps`, must adapt.

  `@ankhorage/surface/theme` now exports `isSwatchReference`, the shape check for swatch references: a color name, a canonical swatch step and an optional alpha from 0 through 1. Resolvers keep rejecting invalid structured colors with an error.

### Patch Changes

- 842056c: Update dependencies: `@ankhorage/runtime`.

## 15.0.1

### Patch Changes

- 56e370f: Update dependencies: `@ankhorage/contracts`.

## 15.0.0

### Major Changes

- 2bdd91f: Implement the canonical shared color model: custom color definitions, per-mode manual swatch
  mappings, and `ThemeColorSwatchReference` values (with per-paint alpha) on Surface color props and on
  `resolveSurfaceColor` and `resolveTextColor`. Resolved themes now expose `colorSwatches` and
  `roleSwatches`. Alpha from 0 through 1 is preserved on
  the referenced paint, and contrast is measured on Color Theory's source-over composite against the
  theme surfaces. The
  `background` mapping is the root backdrop and must be opaque (`alpha` omitted or `1`), as required by
  `@ankhorage/contracts` 30, which Surface now depends on. Contrast is not measured against a custom
  `bg` set on a parent view.

## 14.2.8

### Patch Changes

- 370f7b9: Update dependencies: `@ankhorage/runtime`.

## 14.2.7

### Patch Changes

- 0540109: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 14.2.6

### Patch Changes

- 3c8d5cc: Update dependencies: `@ankhorage/color-theory`.
- 0572877: Update dependencies: `@ankhorage/runtime`.

## 14.2.5

### Patch Changes

- aa01b06: Update dependencies: `@ankhorage/runtime`.
- 129ff34: Update dependencies: `@ankhorage/contracts`.
- f2ad9bb: Update dependencies: `@ankhorage/contracts`.

## 14.2.4

### Patch Changes

- e0e6aa1: Update dependencies: `@ankhorage/runtime`.

## 14.2.3

### Patch Changes

- 8c49c64: Update dependencies: `@ankhorage/runtime`.

## 14.2.2

### Patch Changes

- 606d986: Update dependencies: `@ankhorage/contracts`.
- 090133e: Update dependencies: `@ankhorage/runtime`.

## 14.2.1

### Patch Changes

- 0cd6c86: Update dependencies: `@ankhorage/runtime`.
- 36c9e1f: Update dependencies: `@ankhorage/runtime`.
- 81eb8ef: Update dependencies: `@ankhorage/contracts`.

## 14.2.0

### Minor Changes

- d1b19bc: Expose the canonical `resolveSurfaceColor` and `resolveTextColor` APIs from `@ankhorage/surface/theme`.

### Patch Changes

- 8bcec2a: Update dependencies: `@ankhorage/contracts`.

## 14.1.18

### Patch Changes

- f5d3fa9: Update dependencies: `@ankhorage/runtime`.

## 14.1.17

### Patch Changes

- 4438b52: Update dependencies: `@ankhorage/runtime`.

## 14.1.16

### Patch Changes

- fbc5a1c: Update dependencies: `@ankhorage/contracts`.

## 14.1.15

### Patch Changes

- 076a241: Update dependencies: `@ankhorage/runtime`.
- c0cd09a: Update dependencies: `@ankhorage/contracts`.

## 14.1.14

### Patch Changes

- ead29b0: Update dependencies: `@ankhorage/runtime`.

## 14.1.13

### Patch Changes

- 6614b0e: Update dependencies: `@ankhorage/runtime`.

## 14.1.12

### Patch Changes

- 812ed1d: Update dependencies: `@ankhorage/contracts`.

## 14.1.11

### Patch Changes

- 0326841: Update dependencies: `@ankhorage/runtime`.

## 14.1.10

### Patch Changes

- f88e31d: Update dependencies: `@ankhorage/contracts`.
- be5d185: Update dependencies: `@ankhorage/runtime`.

## 14.1.9

### Patch Changes

- 2d7cffb: Update dependencies: `@ankhorage/contracts`.
- 1acf151: Update dependencies: `@ankhorage/runtime`.

## 14.1.8

### Patch Changes

- 749e42a: Update dependencies: `@ankhorage/runtime`.

## 14.1.7

### Patch Changes

- cf6983f: Update dependencies: `@ankhorage/runtime`.
- 67c4b70: Update dependencies: `@ankhorage/contracts`.
- 4ec22bf: Update dependencies: `@ankhorage/runtime`.

## 14.1.6

### Patch Changes

- 9c623d2: Update dependencies: `@ankhorage/contracts`.
- 831ad45: Update dependencies: `@ankhorage/runtime`.

## 14.1.5

### Patch Changes

- 2c9549b: Update dependencies: `@ankhorage/runtime`.
- 136c8b9: Update dependencies: `@ankhorage/runtime`.
- eab9bd6: Update dependencies: `@ankhorage/runtime`.

## 14.1.4

### Patch Changes

- 1a5174d: Update dependencies: `@ankhorage/contracts`.

## 14.1.3

### Patch Changes

- 0b76ee6: Update dependencies: `@ankhorage/runtime`.
- 68fffb4: Update dependencies: `@ankhorage/runtime`.

## 14.1.2

### Patch Changes

- 7bfa232: Update dependencies: `@ankhorage/contracts`.

## 14.1.1

### Patch Changes

- ecd56fe: Update dependencies: `@ankhorage/contracts`.
- 3959627: Update dependencies: `@ankhorage/runtime`.

## 14.1.0

### Minor Changes

- f93ed99: Add Runtime-resolved source-linked font glyph rendering with explicit selected typography.

## 14.0.13

### Patch Changes

- e41702e: Update dependencies: `@ankhorage/contracts`.

## 14.0.12

### Patch Changes

- ac6613b: Update dependencies: `@ankhorage/contracts`.

## 14.0.11

### Patch Changes

- 0224889: Update dependencies: `@ankhorage/contracts`.

## 14.0.10

### Patch Changes

- 88f9f12: Update dependencies: `@ankhorage/contracts`.

## 14.0.9

### Patch Changes

- d0822cc: Update dependencies: `@ankhorage/contracts`.

## 14.0.8

### Patch Changes

- 3bed4f3: Update dependencies: `@ankhorage/contracts`.

## 14.0.7

### Patch Changes

- 733dcf8: Update dependencies: `@ankhorage/contracts`.

## 14.0.6

### Patch Changes

- 8ebd1ee: Update dependencies: `@ankhorage/contracts`.

## 14.0.5

### Patch Changes

- bb162db: Update dependencies: `@ankhorage/contracts`.

## 14.0.4

### Patch Changes

- dcf0d85: Update dependencies: `@ankhorage/contracts`.

## 14.0.3

### Patch Changes

- b6cd355: Update dependencies: `@ankhorage/contracts`.

## 14.0.2

### Patch Changes

- 59d16de: Update dependencies: `@ankhorage/contracts`.

## 14.0.1

### Patch Changes

- 0cb5c4a: Update dependencies: `@ankhorage/contracts`.

## 14.0.0

### Major Changes

- 59f125c: Replace Radio with RadioButton and add the parent-relative AbsoluteView layout primitive.

## 13.0.4

### Patch Changes

- efff8a3: Update dependencies: `@ankhorage/contracts`.

## 13.0.3

### Patch Changes

- 144b874: Update dependencies: `@ankhorage/contracts`.
- fc4dad5: Declare `react-native-worklets` 0.13.3 as a supported peer version alongside the existing compatible versions.

## 13.0.2

### Patch Changes

- 5d3b123: Update dependencies: `@ankhorage/contracts`.

## 13.0.1

### Patch Changes

- 354121f: Update dependencies: `@ankhorage/contracts`.

## 13.0.0

### Major Changes

- 02c9d45: Remove the obsolete `@ankhorage/surface/authoring-controls` aggregate. Use the canonical individual component and provider entrypoints instead.

### Patch Changes

- 19ee98c: Update dependencies: `@ankhorage/contracts`.

## 12.1.1

### Patch Changes

- 21fb315: Update dependencies: `@ankhorage/utility`.
- 7f8ae06: Update dependencies: `@ankhorage/utility`.

## 12.1.0

### Minor Changes

- 3d1e4c5: Expose canonical individual entrypoints for the existing theme, responsive, and toast runtime APIs.

## 12.0.0

### Major Changes

- 5a904de: Make `View.safeArea` accept explicit safe-area edge arrays only.

### Patch Changes

- 191f37a: Update dependencies: `@ankhorage/utility`.
- f016307: Update dependencies: `@ankhorage/contracts`.

## 11.1.0

### Minor Changes

- cb8a5ef: Add configurable, nesting-safe system inset padding to View.

### Patch Changes

- a580916: Fix individual component entrypoints to resolve SSR-safe web artifacts for browser and ordinary ESM consumers.
- ff2eafc: Use browser safe-area environment variables without resolving the native safe-area peer.

## 11.0.0

### Major Changes

- 1f9660e: Replace the opinionated Surface `Modal` overlay with the React Native `Modal` adapter. Surface no longer provides automatic backdrop, centering, focus scope, raised content surface, or `onDismiss`, `closeOnBackdrop`, and `interactionPolicy` behavior; use React Native `Modal` props and compose presentation content explicitly.

## 10.2.0

### Minor Changes

- 56c1699: Expose each public Surface UI component through a canonical individual package entrypoint.

### Patch Changes

- 1fc80b3: Fix browser SSR when using `ResponsiveProvider` from the aggregate Surface entrypoint.

## 10.1.0

### Minor Changes

- 8b2aef7: Add configurable cross-platform Pressable feedback modes.

## 10.0.2

### Patch Changes

- 970b5e5: Update dependencies: `@ankhorage/contracts`.

## 10.0.1

### Patch Changes

- 470d803: Update dependencies: `@ankhorage/contracts`.

## 10.0.0

### Major Changes

- 29e288c: Unify text, icon and icon-plus-text Button presentation in one implementation with `orientation` (`horizontal` or `vertical`) support; `IconButton` now delegates to the same Button implementation.

  `Button` now requires an `accessibilityLabel` whenever `children` can be `null`, `undefined` or boolean, including icon-only buttons.

### Minor Changes

- 2098ffa: Add ordered color, image and gradient `backgroundLayers` to `View`, with a host-supplied `GradientRendererProvider` boundary for gradient painting.

### Patch Changes

- 815e2bf: Finalize the published `@ankhorage/surface/web` entrypoint by aligning the development and Expo 58 consumer baselines with React Native 0.88.2.

## 9.9.1

### Patch Changes

- bdbcfd6: Update dependencies: `@ankhorage/contracts`.

## 9.9.0

### Minor Changes

- 6231e0e: Expose `SelectionDecoration` from authoring controls to attach selection input and highlighting to a View-compatible target without adding a layout wrapper.

## 9.8.17

### Patch Changes

- 5515faa: Update dependencies: `@ankhorage/contracts`.

## 9.8.16

### Patch Changes

- acd5fce: Update dependencies: `@ankhorage/contracts`.

## 9.8.15

### Patch Changes

- 9013313: Update dependencies: `@ankhorage/contracts`.

## 9.8.14

### Patch Changes

- 86091b3: Update dependencies: `@ankhorage/contracts`.

## 9.8.13

### Patch Changes

- 115ed9f: Update dependencies: `@ankhorage/color-theory`.

## 9.8.12

### Patch Changes

- afa0ece: Update dependencies: `@ankhorage/contracts`.

## 9.8.11

### Patch Changes

- ca1a986: Align the Expo 58 packed-consumer dependency with Expo's required compatible patch range.
- f3d27b4: Embed browser icon fonts in the published web artifact so external consumers do not request relative font assets.

## 9.8.10

### Patch Changes

- dac893a: Preserve browser Popover ancestors during pointer interaction with nested portal overlays.

## 9.8.9

### Patch Changes

- bafdf2d: Update dependencies: `@ankhorage/contracts`.

## 9.8.8

### Patch Changes

- 983d656: Publish browser artifacts with the production React JSX runtime for production SSR compatibility.
- cf1c465: Update dependencies: `@ankhorage/contracts`.

## 9.8.7

### Patch Changes

- 3efa95f: Fix the web entrypoint to use the browser Popover and the consumer React Native Web runtime.

## 9.8.6

### Patch Changes

- 7ba0a0a: Portal web overlays to the document body so clipped application roots cannot hide them.

## 9.8.5

### Patch Changes

- 39c71c6: Update dependencies: `@ankhorage/contracts`.

## 9.8.4

### Patch Changes

- 53a5a27: Update dependencies: `@ankhorage/contracts`.

## 9.8.3

### Patch Changes

- ab7cfe3: Update dependencies: `@ankhorage/contracts`.

## 9.8.2

### Patch Changes

- 97424bc: Expose the browser-safe Bottom Sheet list primitives through the public web entrypoint.

## 9.8.1

### Patch Changes

- 6866747: Fix published browser declaration specifiers for the web and bottom-sheet entrypoints.

## 9.8.0

### Minor Changes

- f85818a: Expose the browser-safe bottom-sheet contract from the published web entrypoint.

### Patch Changes

- 4606596: Bundle the browser-safe bottom-sheet public entrypoint for ESM and SSR consumers.
- 68ef665: Keep packed browser consumer fixtures aligned with the browser-safe bottom-sheet export.
- 7972f09: Update dependencies: `@react-native-vector-icons/fontawesome5`, `@react-native-vector-icons/fontawesome6`, `@react-native-vector-icons/fontawesome`, `@react-native-vector-icons/ionicons`, `@react-native-vector-icons/material-design-icons`, `@types/node`, `@types/react`, `happy-dom`, `playwright-core`, `react-dom`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-svg`, `react-native-worklets`, `react`.
- c0ed8fa: Update dependencies: `@ankhorage/utility`.
- 4cac747: Update dependencies: `@ankhorage/contracts`.
- da5e9e0: Keep the public package metadata contract aligned with the browser-safe bottom-sheet artifact.

## 9.7.2

### Patch Changes

- 6dae018: Expose the browser-safe public Surface API from `@ankhorage/surface/web`.

## 9.7.1

### Patch Changes

- e29a5b4: Restore the declared native and web build targets validated by the published Doctor rules.

## 9.7.0

### Minor Changes

- 0cb65da: Publish the browser-safe `@ankhorage/surface/web` foundation entrypoint.

### Patch Changes

- 4e8e23a: Update dependencies: `@ankhorage/contracts`.

## 9.6.3

### Patch Changes

- 60df409: Fit browser Popover content within the viewport by flipping, shifting, clamping, and constraining tall overlays.

## 9.6.2

### Patch Changes

- b41292c: Update dependencies: `@ankhorage/contracts`.

## 9.6.1

### Patch Changes

- 6f4a780: Update dependencies: `@ankhorage/contracts`.

## 9.6.0

### Minor Changes

- 9665583: Add Button labelWeight support for semiBold and bold labels.
- d750b9e: Add an intrinsic SVG color mode for multicolor icons.

### Patch Changes

- 979c462: Expose canonical Popover, Switch, Surface, responsive, and theme runtime controls through the browser-safe authoring facade.
- 07bcb2a: Update dependencies: `@ankhorage/contracts`.
- 1b56ca8: Update dependencies: `@ankhorage/color-theory`, `@ankhorage/contracts`.
- 5d19cbd: Update dependencies: `@ankhorage/contracts`.

## 9.5.20

### Patch Changes

- f3421df: Preserve View flex layout in server-rendered React Native Web output before hydration.

## 9.5.19

### Patch Changes

- aa01ac8: Add the public `ReactNativeWebStyleSheet` document integration for React Native Web server rendering so View layout styles are present before hydration.

## 9.5.18

### Patch Changes

- 936671b: Update dependencies: `@ankhorage/contracts`.

## 9.5.17

### Patch Changes

- 4431050: Route bottom-sheet browser and Node SSR exports through React Native Web adapters.

## 9.5.16

### Patch Changes

- d821fea: Support the independently validated Expo 58 React Native peer tuple.

## 9.5.15

### Patch Changes

- 59bb7ad: Fix React Native Web checkbox checked state in the browser accessibility tree.

## 9.5.14

### Patch Changes

- 5dd5aea: Declare tested Vector Icons 14.0.0 compatibility alongside the supported 13.x peer lines.

## 9.5.13

### Patch Changes

- 48e17a5: Emit Node ESM-compatible declaration imports for strict NodeNext consumers.

## 9.5.12

### Patch Changes

- da53413: Resolve Metro platform exports from the published JavaScript artifacts.

## 9.5.11

### Patch Changes

- aa11e02: Fix Node ESM resolution for the theme public entrypoint and its reachable implementation graph.

## 9.5.10

### Patch Changes

- 3342bae: Update dependencies: `@ankhorage/color-theory`.

## 9.5.9

### Patch Changes

- 6e3750a: Export Field and Pressable from the browser-safe authoring-controls entrypoint.

## 9.5.8

### Patch Changes

- 5efb819: Update dependencies: `@ankhorage/capability`, `@ankhorage/utility`.

## 9.5.7

### Patch Changes

- e7aad67: Add canonical repository metadata for runtime discovery and validation.

## 9.5.6

### Patch Changes

- 9eb0ebb: Update dependencies: `@ankhorage/contracts`.

## 9.5.5

### Patch Changes

- db59e4d: Update dependencies: `@ankhorage/contracts`.

## 9.5.4

### Patch Changes

- 5725fc4: Expose the browser-safe authoring control entrypoint without loading application chrome.

## 9.5.3

### Patch Changes

- f375557: Update dependencies: `@ankhorage/contracts`.

## 9.5.2

### Patch Changes

- e53aed9: Update dependencies: `@ankhorage/contracts`.

## 9.5.1

### Patch Changes

- 497e780: Emit the browser Popover entrypoint as standard JavaScript so browser bundlers can parse it.

## 9.5.0

### Minor Changes

- 68db7bb: Add a browser-only Popover entrypoint that does not load React Native modules.

## 9.4.19

### Patch Changes

- 5316919: Update dependencies: `@ankhorage/contracts`.

## 9.4.18

### Patch Changes

- ccb6e49: Update dependencies: `@ankhorage/contracts`.

## 9.4.17

### Patch Changes

- 18cebe2: Update dependencies: `@ankhorage/contracts`.

## 9.4.16

### Patch Changes

- f7afecb: Update dependencies: `@ankhorage/contracts`.

## 9.4.15

### Patch Changes

- 23c4d50: Update dependencies: `@ankhorage/contracts`.

## 9.4.14

### Patch Changes

- bfb2739: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.4.13

### Patch Changes

- baed1ca: Update dependencies: `@ankhorage/color-theory`, `@ankhorage/contracts`.

## 9.4.12

### Patch Changes

- 5340e24: Support controlled pull-to-refresh state and callbacks through `ScrollView`.

## 9.4.11

### Patch Changes

- 45f3725: Keep responsive rendering stable through server hydration before applying browser viewport changes.

## 9.4.10

### Patch Changes

- 9fbc14b: Update dependencies: `@ankhorage/contracts`.

## 9.4.9

### Patch Changes

- 0e83779: Update dependencies: `@ankhorage/utility`.

## 9.4.8

### Patch Changes

- edcfd6e: Update dependencies: `@ankhorage/contracts`.

## 9.4.7

### Patch Changes

- 3e3fad7: Update dependencies: `@ankhorage/utility`.

## 9.4.6

### Patch Changes

- c4fbea6: Synchronize the managed release verifier and keep capability validation tooling out of the published runtime dependencies.

## 9.4.5

### Patch Changes

- 0f9a15d: Declare `@ankhorage/capability` as a runtime dependency so packed catalog verification resolves from the installed package boundary.

## 9.4.4

### Patch Changes

- 72c6f1f: Use the singular Contracts capability declaration and standalone Capability validation toolkit.

## 9.4.3

### Patch Changes

- 56d88af: Restore the tested Expo SDK 57 peer tuple alongside the current React Native 0.87 development tuple.

## 9.4.2

### Patch Changes

- 237f340: Update dependencies: `@ankhorage/contracts`.

## 9.4.1

### Patch Changes

- f9002c2: Update dependencies: `@ankhorage/contracts`.

## 9.4.0

### Minor Changes

- 3d9d961: Publish the canonical `theme.setMode` capability for portable theme-mode invocation.

## 9.3.3

### Patch Changes

- 3f0790a: Update dependencies: `@ankhorage/contracts`.

## 9.3.2

### Patch Changes

- a61aac0: Update dependencies: `@ankhorage/contracts`.

## 9.3.1

### Patch Changes

- 05b35d6: Update dependencies: `@ankhorage/contracts`.

## 9.3.0

### Minor Changes

- 5ad50dd: Add an attached tab presentation variant that keeps the active tab and panel on one semantic surface across light, dark, and inverted polarity.

## 9.2.0

### Minor Changes

- 5c2f97d: Add inherited inverted surface polarity with contrast-safe semantic projection

## 9.1.116

### Patch Changes

- 3421a15: Update dependencies: `@ankhorage/contracts`.

## 9.1.115

### Patch Changes

- b9a911a: Update dependencies: `@ankhorage/contracts`.

## 9.1.114

### Patch Changes

- 2d372bb: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.113

### Patch Changes

- 77b83b9: Update Renovate-managed workflows.

## 9.1.112

### Patch Changes

- e742cfe: Update Renovate-managed workflows.
- e78942b: Update dependencies: `@ankhorage/devtools`.

## 9.1.111

### Patch Changes

- 93ad289: Update dependencies: `@ankhorage/devtools`.

## 9.1.110

### Patch Changes

- 08e75fb: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.109

### Patch Changes

- 2fdf88f: Update Renovate-managed workflows.

## 9.1.108

### Patch Changes

- 0548e1f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.107

### Patch Changes

- 607232a: Update Renovate-managed workflows.

## 9.1.106

### Patch Changes

- cd865cb: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.105

### Patch Changes

- 37bb395: Update Renovate-managed workflows.

## 9.1.104

### Patch Changes

- 30d8c10: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.103

### Patch Changes

- ed15c11: Update Renovate-managed workflows.

## 9.1.102

### Patch Changes

- 490a989: Update Renovate-managed workflows.
- 4df4a54: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.101

### Patch Changes

- bf3b547: Update dependencies: `react-native-reanimated`.

## 9.1.100

### Patch Changes

- e525588: Update Renovate-managed workflows.
- f0919e9: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.99

### Patch Changes

- ab73d2f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.98

### Patch Changes

- 3d98189: Update Renovate-managed workflows.

## 9.1.97

### Patch Changes

- b4c6eae: Update dependencies: `@ankhorage/contracts`.

## 9.1.96

### Patch Changes

- 294c90b: Update Renovate-managed workflows.

## 9.1.95

### Patch Changes

- 51e2c8c: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.94

### Patch Changes

- 3af2f69: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.93

### Patch Changes

- f046d84: Update Renovate-managed workflows.
- 3eae53e: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.92

### Patch Changes

- 6bb3e91: Update Renovate-managed workflows.

## 9.1.91

### Patch Changes

- cfbcaa7: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.90

### Patch Changes

- c6bf2e7: Update Renovate-managed workflows.

## 9.1.89

### Patch Changes

- 55e69da: Update dependencies: `@ankhorage/utility`.

## 9.1.88

### Patch Changes

- 13c11b2: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.87

### Patch Changes

- b602b98: Update Renovate-managed workflows.

## 9.1.86

### Patch Changes

- a7313c1: Update Renovate-managed workflows.
- ffa9e1b: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.85

### Patch Changes

- 3a2791c: Update dependencies: `@ankhorage/utility`.

## 9.1.84

### Patch Changes

- 856d028: Update Renovate-managed workflows.

## 9.1.83

### Patch Changes

- 93f439e: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.82

### Patch Changes

- 379407a: Update Renovate-managed workflows.

## 9.1.81

### Patch Changes

- 6ffb003: Update dependencies: `@ankhorage/utility`.

## 9.1.80

### Patch Changes

- c20f6c4: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.79

### Patch Changes

- f28bb86: Update Renovate-managed workflows.

## 9.1.78

### Patch Changes

- bac2dbc: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.1.77

### Patch Changes

- 4b7316e: Update Renovate-managed workflows.

## 9.1.76

### Patch Changes

- 870effb: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.75

### Patch Changes

- 54f69c5: Update Renovate-managed workflows.

## 9.1.74

### Patch Changes

- 0748595: Update Renovate-managed workflows.
- 5ef3edb: Update dependencies: `@ankhorage/contracts`.

## 9.1.73

### Patch Changes

- 1467f16: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.72

### Patch Changes

- f1ba7a9: Update Renovate-managed workflows.

## 9.1.71

### Patch Changes

- 7a7a8cc: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.70

### Patch Changes

- 051f023: Update Renovate-managed workflows.

## 9.1.69

### Patch Changes

- c1526a4: Update dependencies: `@ankhorage/contracts`.

## 9.1.68

### Patch Changes

- 762e56a: Update Renovate-managed workflows.

## 9.1.67

### Patch Changes

- 94ba11b: Update Renovate-managed workflows.
- 1956840: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.66

### Patch Changes

- 84e09b8: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.65

### Patch Changes

- 0b944a0: Update Renovate-managed workflows.

## 9.1.64

### Patch Changes

- 2a0ddbb: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.1.63

### Patch Changes

- 1811267: Update Renovate-managed workflows.

## 9.1.62

### Patch Changes

- a7db91d: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.61

### Patch Changes

- 977ae2a: Update Renovate-managed workflows.
- 94206ea: Update dependencies: `@ankhorage/utility`.

## 9.1.60

### Patch Changes

- 08fe0ec: Update Renovate-managed workflows.
- 2ffc088: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.1.59

### Patch Changes

- 1ed2009: Update Renovate-managed workflows.
- b2c2a24: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.58

### Patch Changes

- 1830f97: Update Renovate-managed workflows.
- 79f701a: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.57

### Patch Changes

- 8a42d33: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.56

### Patch Changes

- 6d668d9: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.55

### Patch Changes

- d0c3871: Update Renovate-managed workflows.
- abfc236: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.54

### Patch Changes

- 2c9b698: Update dependencies: `@ankhorage/utility`.

## 9.1.53

### Patch Changes

- 1422fb4: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.1.52

### Patch Changes

- 00bfe0f: Update dependencies: `@types/node`.
- b7e4a89: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.51

### Patch Changes

- 6a9cead: Update Renovate-managed workflows.

## 9.1.50

### Patch Changes

- 9577c8d: Update Renovate-managed workflows.

## 9.1.49

### Patch Changes

- ea48f13: Update dependencies: `@ankhorage/contracts`.

## 9.1.48

### Patch Changes

- 20dde11: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.47

### Patch Changes

- c95c148: Update Renovate-managed workflows.

## 9.1.46

### Patch Changes

- 051bb0e: Update dependencies: `@ankhorage/utility`.

## 9.1.45

### Patch Changes

- 3aa3f56: Update Renovate-managed workflows.

## 9.1.44

### Patch Changes

- f1ddcec: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 9.1.43

### Patch Changes

- 429fe53: Update dependencies: `@ankhorage/contracts`.

## 9.1.42

### Patch Changes

- 7b32d1d: Update Renovate-managed workflows.

## 9.1.41

### Patch Changes

- 5076f64: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.40

### Patch Changes

- f46f9a2: Update Renovate-managed workflows.

## 9.1.39

### Patch Changes

- 3fc1fec: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.38

### Patch Changes

- 03ead05: Update Renovate-managed workflows.
- 32319c5: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.1.37

### Patch Changes

- d665d1b: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.
- 55da8ed: Update Renovate-managed workflows.

## 9.1.36

### Patch Changes

- 2291ffa: Update dependencies: `@ankhorage/contracts`.

## 9.1.35

### Patch Changes

- d8fa6f6: Update Renovate-managed workflows.

## 9.1.34

### Patch Changes

- ec1f394: Update dependencies: `@ankhorage/utility`.

## 9.1.33

### Patch Changes

- 01b5ef8: Update dependencies: `@ankhorage/contracts`.

## 9.1.32

### Patch Changes

- 297f10b: Update Renovate-managed workflows.

## 9.1.31

### Patch Changes

- d68e78e: Update dependencies: `@ankhorage/contracts`.

## 9.1.30

### Patch Changes

- 574ee28: Update Renovate-managed workflows.
- e941851: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.29

### Patch Changes

- b60cca1: Update Renovate-managed workflows.

## 9.1.28

### Patch Changes

- 09dcb24: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.27

### Patch Changes

- 4b800ee: Update Renovate-managed workflows.

## 9.1.26

### Patch Changes

- ac7b517: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.25

### Patch Changes

- 1a3504f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.24

### Patch Changes

- d9349c6: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.23

### Patch Changes

- 99a638a: Update Renovate-managed workflows.

## 9.1.22

### Patch Changes

- c15bf74: Update Renovate-managed workflows.

## 9.1.21

### Patch Changes

- d103cf4: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.20

### Patch Changes

- 394907f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.19

### Patch Changes

- 41ec6cd: Update Renovate-managed workflows.
- d890725: Update dependencies: `@ankhorage/contracts`.

## 9.1.18

### Patch Changes

- 6d15ff1: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.17

### Patch Changes

- 53931d3: Update Renovate-managed workflows.

## 9.1.16

### Patch Changes

- 049029e: Update Renovate-managed workflows.
- 13da8a2: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.15

### Patch Changes

- c3db6ea: Update dependencies: `@ankhorage/utility`.

## 9.1.14

### Patch Changes

- 91a7891: Keep image-source narrowing and layout dimensions compatible across the supported React Native 0.86 and 0.87 lines.
- 89e24aa: Update Renovate-managed workflows.

## 9.1.13

### Patch Changes

- 5c7d9ff: Update dependencies: `react-native-safe-area-context`.
- 651f094: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.12

### Patch Changes

- 4c6c29f: Update Renovate-managed workflows.

## 9.1.11

### Patch Changes

- 5ddaf41: Update dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.1.10

### Patch Changes

- 2698cb8: Preserve the previously supported React Native ecosystem peer ranges while keeping the latest tested development baseline.

## 9.1.9

### Patch Changes

- 339d507: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.1.8

### Patch Changes

- 67c1faa: Consolidate the current Renovate dependency updates, adapt Surface to React Native 0.87 host and image-source types, and restore release documentation validation.
- 3772594: Update Ankhorage dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- ef91354: Update dependencies from Renovate pull request #244.
- 655fca6: Update dependencies from Renovate pull request #249.
- edc9d6f: Update dependencies from Renovate pull request #250.
- f3b9ca9: Update dependencies from Renovate pull request #252.
- c6ddd9a: Update dependencies from Renovate pull request #253.
- 2f7c98d: Update dependencies from Renovate pull request #254.
- 874803c: Update Ankhorage dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- 0601633: Update dependencies from Renovate pull request #259.
- a4a4e83: Update dependencies from Renovate pull request #262.

## 9.1.7

### Patch Changes

- c12104e: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.1.6

### Patch Changes

- 13b2f03: Update Ankhorage dependencies: `@ankhorage/utility`.

## 9.1.5

### Patch Changes

- f6478b5: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.1.4

### Patch Changes

- e9e1cf8: Update Ankhorage dependencies: `@ankhorage/utility`.

## 9.1.3

### Patch Changes

- 412128e: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.1.2

### Patch Changes

- ee52390: Keep inactive tab separators while removing the visible bottom border from the selected tab so active tabs visually connect to their panel without changing tab height.

## 9.1.1

### Patch Changes

- a41f339: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.1.0

### Minor Changes

- bea3e43: Add trailing tab content and opt-in equal-width TabList fill distribution for badges and responsive tab bars.

## 9.0.15

### Patch Changes

- cad0524: Update Ankhorage dependencies: `@ankhorage/utility`.

## 9.0.14

### Patch Changes

- 3db6b74: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.13

### Patch Changes

- bb8a25a: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.12

### Patch Changes

- 3dad165: Forward canonical View layout props through Tabs and TabPanel so bounded tab content can host a scrolling child.

## 9.0.11

### Patch Changes

- 7a6cd3f: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.10

### Patch Changes

- 93ce233: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.9

### Patch Changes

- 91caf32: Make the public bottom-sheet boundary portable on Web with React Native Web scrollables and a
  Gorhom-free browser provider while preserving the native Gorhom implementation.

## 9.0.8

### Patch Changes

- f7e83d0: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.7

### Patch Changes

- 82ee0ad: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.6

### Patch Changes

- a4d56dd: Render Surface icons through a native-free web adapter using the official React Native Vector Icons
  glyphmaps and fonts, preventing browser bundles from reaching React Native codegen modules.

## 9.0.5

### Patch Changes

- 233f5ea: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.4

### Patch Changes

- 0ac31c6: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/utility`.

## 9.0.3

### Patch Changes

- 177b0ac: Update Ankhorage dependencies: `@ankhorage/color-theory`, `@ankhorage/contracts`, `@ankhorage/paradox`.

## 9.0.2

### Patch Changes

- c046554: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 9.0.1

### Patch Changes

- 43bfcf9: Expose the canonical Surface color and emphasis catalogs through the React-free `@ankhorage/surface/color` subpath.

## 9.0.0

### Major Changes

- c514433: Normalize theme, font, interaction-policy, and surface-color ownership. Add a nested ThemeScope boundary, remove raw theme/context internals and translation runtime from the public API, and consume deep object operations from @ankhorage/utility.

## 8.0.0

### Major Changes

- 337bcec: Replace the public `ButtonBase` foundation primitive with the native-aligned `Pressable` feature. Import `Pressable` and `PressableProps` from `@ankhorage/surface`; the legacy `src/primitives` path and `ButtonBase` API are removed.

## 7.0.0

### Major Changes

- 2977e37: Move the remaining legacy component APIs into canonical feature ownership. `Field` and `Switch` now live under the form capability, `List` and `ListItem` share the new list capability, and `Textarea`, `Label`, and `HelperText` are removed in favor of `TextInput multiline` and field-owned presentation.

## 6.0.0

### Major Changes

- 574a34b: Replace legacy layout aliases with canonical React Native-named `View` and `ScrollView` primitives, remove redundant layout presets, and move AppBar and responsive Show to their owning boundaries.

## 5.0.1

### Patch Changes

- 14c083f: Move Modal and the accessible Tabs system to canonical feature ownership without changing their public root API.

## 5.0.0

### Major Changes

- 33ee8c2: Replace the ambiguous `Menu` API with feature-owned `PopoverMenu`, migrate Tooltip onto the shared Popover capability, and expose Gorhom-integrated bottom-sheet scrollables with direct scrollable content hosting.

## 4.4.1

### Patch Changes

- 6af42ff: Move documentation examples to the repository-root examples structure and add type-aware lint coverage for them.

## 4.4.0

### Minor Changes

- ee44bc6: Add a feature-owned toast runtime and anchored popover foundation, and modernize Surface-owned React contexts to the React 19 context API.

## 4.3.0

### Minor Changes

- 00ffbe0: Add a feature-owned accordion foundation with single/multiple state, controlled and uncontrolled values, accessible trigger/content semantics, and passive interaction support.

## 4.2.1

### Patch Changes

- 69d014d: Migrate ZORA-aligned Surface UI elements to canonical feature-owned source architecture while preserving the public root API.

## 4.2.0

### Minor Changes

- aab8831: Add a stable KeyboardAvoidingView layout primitive backed directly by React Native.

## 4.1.0

### Minor Changes

- 6476bf4: Add the provider-backed BottomSheetModal controller with `BottomSheetProvider` and
  `useBottomSheet()` through the dedicated `@ankhorage/surface/bottom-sheet` entrypoint.

## 4.0.0

### Major Changes

- ae190ea: Remove obsolete ActionSheet, Drawer, and navigation-chrome APIs now owned by canonical composition and @ankhorage/navigator.

## 3.4.6

### Patch Changes

- 191daf8: Render structured Radio children directly instead of nesting non-text React nodes inside native Text while preserving primitive label typography and radio semantics.

## 3.4.5

### Patch Changes

- f297152: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 7bcf2d9: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 3.4.4

### Patch Changes

- f25351a: Render bundled SVG icon assets on React Native Web without relying on the native-only Image asset resolver.

## 3.4.3

### Patch Changes

- 5193f1e: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 3.4.2

### Patch Changes

- 1b6024a: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 3.4.1

### Patch Changes

- 313476c: Type SVG Icon styles as view styles while keeping font Icon styles as text styles.

## 3.4.0

### Minor Changes

- 2ceb0de: Render SVG assets through the existing `Icon` component by accepting a mutually exclusive
  `source` prop backed by `react-native-svg`.

## 3.3.0

### Minor Changes

- 79e8f63: Add a pure `@ankhorage/surface/theme` package entrypoint so non-React tooling can resolve themes and inspect canonical color diagnostics without loading the component runtime.

## 3.2.0

### Minor Changes

- 6d870b5: Complete the resolved runtime color semantics with canonical status colors, accessible interaction states, and Color Theory selection and contrast diagnostics.

## 3.1.3

### Patch Changes

- c72d8c3: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 3.1.2

### Patch Changes

- 5e322be: Update Ankhorage dependencies: `@ankhorage/color-theory`.

## 3.1.1

### Patch Changes

- 125e183: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 3.1.0

### Minor Changes

- 8e53b45: Add the canonical `MaterialDesignIcons` provider backed by the scoped React Native Vector Icons static package.

## 3.0.2

### Patch Changes

- 6151096: Compile React Native Web box pointer-event modes through static styles so empty overlay roots no longer intercept application controls.

## 3.0.1

### Patch Changes

- c07471b: Support the React Native 0.86 patch line as a peer while validating Surface against the canonical React Native 0.86.3 application baseline.

## 3.0.0

### Major Changes

- cf8741c: Move the consumer baseline to React 19.2.3, React Native 0.86.2, React Native Web 0.21, and TypeScript 6. Replace the Expo vector-icons resolver with the portable scoped RNVI static architecture for the intentional Ionicons and Font Awesome provider contract. FontAwesome5 and FontAwesome6 icons now require an explicit typed `regular`, `solid`, or `brand` variant.

## 2.2.1

### Patch Changes

- 7f410d4: Preserve Stack child flex and min-size semantics by applying spacing with the container gap property instead of wrapper views.

## 2.2.0

### Minor Changes

- a75ca48: Resolve canonical authored theme token overrides into Surface runtime tokens while preserving defaults, validating invalid values explicitly, avoiding default-token mutation, and keeping module-derived font families isolated from persisted theme source.

## 2.1.1

### Patch Changes

- dbfb4e6: Update COLOR-THEORY

## 2.1.0

### Minor Changes

- b09d26d: Add the uniform interactionPolicy="enabled" | "passive" contract to Surface-owned interactive primitives.

## 2.0.3

### Patch Changes

- 7a63a04: Add reusable inverse surface/content semantics and use the paired colors for readable mode-aware tooltips.

## 2.0.2

### Patch Changes

- 1f1f02f: Update Menu.

## 2.0.1

### Patch Changes

- 5c55cb1: Add ActionSheet and ActionSheetItem primitives for mobile-friendly contextual actions.

## 2.0.0

### Major Changes

- 67f0775: Replace the public `tone` model with explicit `color` and `emphasis` APIs and export canonical
  Surface color/emphasis constants and types from the root package entrypoint.

  ### Breaking changes
  - Renamed semantic styling props from `tone` to `color` across public components.
  - Renamed content contrast props from `tone` to `emphasis` for text-like APIs.
  - Replaced `ComponentTone`/`TextTone`/`ToastTone` public typings with:
    - `SurfaceColor`
    - `SurfaceEmphasis`
    - `SurfacePaletteColor`
    - `SurfaceStatusColor`
  - Added root exports for:
    - `SURFACE_PALETTE_COLORS`
    - `SURFACE_STATUS_COLORS`
    - `SURFACE_COLORS`
    - `SURFACE_EMPHASES`

  ### Why

  The previous `tone` vocabulary mixed semantic color roles and text emphasis in one concept.
  This change separates those concerns and establishes a single canonical color/emphasis source of
  truth for downstream packages.

## 1.4.0

### Minor Changes

- 247dd05: Add a `ScrollArea` layout primitive for themed, responsive scroll containers.

  `ScrollArea` wraps React Native `ScrollView` behind Surface so higher-level packages such as ZORA can build screen-level scrolling without importing raw React Native scroll primitives directly.

## 1.3.1

### Patch Changes

- 35a27e9: Update packages

## 1.3.0

### Minor Changes

- 4e168c9: Add a low-level `AppBar` layout primitive with leading, center, and trailing slots.

  The new primitive is navigator-agnostic, supports optional safe-area top padding via `react-native-safe-area-context`, and keeps visual styling minimal with an optional divider. It is intended as the Surface foundation for future product-facing AppBar components in ZORA.

## 1.2.0

### Minor Changes

- 73fd969: Add a render-only Image primitive.

  This introduces a Surface `Image` component with string and React Native image source support, token-aware sizing and radius props, `fit`/`resizeMode` behavior, accessibility label mapping, and provider-neutral `fallbackSource` handling for load errors.

## 1.1.0

### Minor Changes

- e7ee603: add router-agnostic chrome primitives

## 1.0.3

### Patch Changes

- c8c99de: Support canonical icon provider aliases for Expo vector icons.

  Surface now resolves provider strings such as `material-community` and `material-community-icons` to Expo's `MaterialCommunityIcons` export, so serialized route icons can use stable provider identifiers without falling back to Ionicons.

## 1.0.2

### Patch Changes

- de83ae5: Consume `@ankhorage/color-theory` semantic status helpers for danger/success/warning roles.

## 1.0.1

### Patch Changes

- c0c242d: update package

## 1.0.0

### Major Changes

- 67248af: **Breaking: Surface now consumes `@ankhorage/color-theory` as the sole runtime color engine**

  ### Removed APIs
  - `AnkhTheme` type removed — replaced by `SurfaceTheme` (no deprecated alias)
  - `ColorTone` re-export removed from Surface
  - `colorTone` field removed from `ThemeConfig`/`ThemeModeConfig` — no longer accepted or read
  - Tone-driven palette generation removed (`getColorToneRolePalette`, `RolePaletteKind`, etc.)
  - Local `ColorScale` model removed — replaced by `ColorSwatch` / `GeneratedThemeSwatches` from `@ankhorage/color-theory`
  - `ThemeTokens.scales` renamed to `ThemeTokens.swatches` (type is now `GeneratedThemeSwatches`)
  - Direct `culori` dependency removed from Surface
  - All local OKLCH helpers, `SCALE_STEPS`, `getHarmonyHues`, `generateColorScale`, `LIGHTNESS_CURVES`, `CHROMA_BY_STEP`, `SEMANTIC_STEPS`, and similar internals removed

  ### New APIs
  - `SurfaceTheme` is now the public resolved runtime theme type
  - `@ankhorage/color-theory` added as a direct runtime dependency
  - `@ankhorage/contracts` updated to `^1.1.0` (no `colorTone` in `ThemeModeConfig`)
  - `resolveSemanticColors()` exported from `colorEngine` — maps color-theory `SemanticColorToken` references to hex values from generated swatches
  - Generated chromatic roles are ordinal only: `primary`, `secondary`, `tertiary`, `quaternary` — no `accent`, `highlight`, `surfaceTint`, or `base` role names in swatches
  - Invalid primary colors now fail deterministically (throw) instead of silently falling back to blue
  - `neutral` swatch is required and powers all foundation semantics (backgrounds, borders, text, disabled states)
  - Primary color is preserved at swatch step `500`: `swatches.primary[500] === modeConfig.primaryColor`
  - Readable foreground tokens derived centrally via `getReadableForeground()` from `@ankhorage/color-theory`

  ### Migration

  Replace `AnkhTheme` with `SurfaceTheme` throughout your codebase.

  Remove `colorTone` from any `ThemeConfig` or `ThemeModeConfig` objects — it is no longer a valid field.

  Replace any reference to `theme.scales` with `theme.swatches`.

## 0.2.4

### Patch Changes

- 598daa1: Add the standard package tooling baseline script and workflow files.

## 0.2.3

### Patch Changes

- 55908af: Align Surface color-tone role palette mappings with the background/foreground lane direction used by app-facing theme tooling.

## 0.2.2

### Patch Changes

- 1711172: Update @ankhorage/contracts

## 0.2.1

### Patch Changes

- 03e62a3: Release Trigger @ankhorage/contracts update

## 0.2.0

### Minor Changes

- d9c21be: Updates theme configuration to use `colorTone` / `ColorTone` from `@ankhorage/contracts` and aligns internal color-engine naming.

## 0.1.12

### Patch Changes

- 173d938: Export @types/culori as a regular dependency

## 0.1.11

### Patch Changes

- c3ed0d8: Update @ankhorage/contracts

## 0.1.10

### Patch Changes

- 01ace8c: update @ankhorage/contracts

## 0.1.9

### Patch Changes

- f454c88: Fix infinite render loop in overlay portal

  Splits overlay context into state and actions to prevent Portal from
  re-registering overlays on every render. Fixes "Maximum update depth exceeded"
  when opening Modal and Drawer.

## 0.1.8

### Patch Changes

- 2869a08: Update test file for package.json 'files' & 'exports'

## 0.1.7

### Patch Changes

- 24eb548: Fix eslint

## 0.1.6

### Patch Changes

- d4d6107: Export src/ for better Metro debugging. Enable inlineSources for builds

## 0.1.5

### Patch Changes

- Refresh the README copy so the published package overview, installation, usage, and positioning match the current messaging.

## 0.1.4

### Patch Changes

- Fix Expo Web icon rendering by importing `@expo/vector-icons` through a bundler-safe static module path instead of runtime `require` resolution.

## 0.1.3

### Patch Changes

- Fix Expo Web icon loading by resolving the runtime module loader from the local Metro `require` function before falling back to `globalThis.require`.

## 0.1.2

### Patch Changes

- Fix Expo Web icon loading by removing the `import.meta`-based runtime require path so Metro can bundle the package correctly.

## 0.1.1

### Patch Changes

- 5aea65c: Stabilize the public package surface for Phase 4 by rewriting the adoption docs, broadening shared tone and variant coverage, tightening read-only control semantics, hardening menu and tab accessibility behavior, and adding regression tests for exports and state contracts.

## 0.1.0

### Minor Changes

- Add Phase-1 design-system primitives and components, including shared semantic theme aliases,
  internal UI resolvers, the `Text` and `ButtonBase` primitives, new layout helpers, and the
  first reusable component wave: `Button`, `IconButton`, `Card`, `Badge`, `ListItem`, and
  `TextInput`.
- Add the Phase-2 form and control layer, including unified field-state and selection-control
  resolvers, form composition primitives (`Field`, `Label`, `HelperText`), `Textarea`, and the
  selection controls `Checkbox`, `Radio`, and `Switch`.
- Add the Phase-3 overlay and navigation layer, including portal and overlay-stack
  infrastructure, centralized focus management, and the new components `Modal`, `Drawer`,
  `Tabs`, `Toast`, `Tooltip`, and `Menu`.
- Refine the Phase-3 overlay and navigation layer by fixing disabled-item keyboard navigation
  in `Menu`, stabilizing tab registration in `Tabs`, recomputing overlay stack ordering after
  removals, and correcting toast timer and dismiss behavior.
- Adopt Changesets-based release tracking for the package, align release access with the
  public npm publish config, add GitHub Actions CI for lint, test, build, and changeset
  validation, and add release automation for npm publishing.

## 0.0.2

### Patch Changes

- b556c63: Replace ESLint and Prettier with @ankhorage/devtools
