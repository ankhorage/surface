# Text and Heading

Surface publishes `Text` and `Heading` from `@ankhorage/surface`, `@ankhorage/surface/text`, and `@ankhorage/surface/heading` (the latter two export their matching component and props). All entrypoints use the same theme and responsive runtime installed by `ThemeProvider`.

`Text` supports `children`, `text`, or `i18nKey` content (in that priority order); responsive `variant`, `align`, and `weight`; semantic `color` and `emphasis`; `italic`, `inline`, and `style`; `numberOfLines`, `selectable`, `nativeID`, `testID`, and React Native text accessibility props. `inline` renders a `span` on web for content nested within a heading. Its native host remains React Native `Text`.

`Heading` supports `children`, `text`, or `i18nKey`; semantic `level` from 1 through 6; responsive `size` (a Surface heading level used for visual size), `align`, and `weight`; semantic `color` and `emphasis`; `italic` and `style`; and text host, selection, and accessibility props. On web, `level` selects the actual `h1` through `h6` element independently of visual `size`. On native, the host has the header accessibility role.

Recipe owners can resolve their own theme choices into these props and pass a final `style` for recipe-specific typography. Surface remains the rendering owner; recipes and authoring context stay with the consumer.
