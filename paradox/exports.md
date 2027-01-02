# Public API

## AbsoluteView

Kind: `function`
Module: `src/features/layout/adapters/inbound/AbsoluteView.tsx`
Source: `src/features/layout/adapters/inbound/AbsoluteView.tsx:9:1`

Renders a parent-relative absolute layer for positioned presentation content.

### Signatures

- `({
  accessibilityLabel,
  blocking = false,
  children,
  interactionPolicy,
  padding = 0,
  placement = 'fill',
  testID,
}: AbsoluteViewProps) => React.JSX.Element`
  - {
  accessibilityLabel,
  blocking = false,
  children,
  interactionPolicy,
  padding = 0,
  placement = 'fill',
  testID,
}: `AbsoluteViewProps`
  - returns: `React.JSX.Element`

## AbsoluteViewPlacement

Kind: `unknown`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:26:1`

## AbsoluteViewProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:99:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| blocking | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| padding | property | `number \| undefined` | no |  |
| placement | property | `AbsoluteViewPlacement \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## Accordion

Kind: `function`
Module: `src/features/accordion/adapters/inbound/Accordion.tsx`
Source: `src/features/accordion/adapters/inbound/Accordion.tsx:15:1`

Coordinates controlled or uncontrolled accordion expansion state.

### Signatures

- `(props: AccordionProps) => React.JSX.Element`
  - props: `AccordionProps`
  - returns: `React.JSX.Element`

## AccordionContent

Kind: `function`
Module: `src/features/accordion/adapters/inbound/AccordionContent.tsx`
Source: `src/features/accordion/adapters/inbound/AccordionContent.tsx:9:1`

Renders an accordion item's content when expanded or force-mounted.

### Signatures

- `({
  children,
  forceMount = false,
  style,
  ...viewProps
}: AccordionContentProps) => React.JSX.Element | null`
  - {
  children,
  forceMount = false,
  style,
  ...viewProps
}: `AccordionContentProps`
  - returns: `React.JSX.Element | null`

## AccordionContentProps

Kind: `type`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:48:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| forceMount | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## AccordionItem

Kind: `function`
Module: `src/features/accordion/adapters/inbound/AccordionItem.tsx`
Source: `src/features/accordion/adapters/inbound/AccordionItem.tsx:10:1`

Provides one accordion item's value, state, and trigger/content identifiers.

### Signatures

- `({
  children,
  disabled = false,
  interactionPolicy,
  value,
  ...viewProps
}: AccordionItemProps) => React.JSX.Element`
  - {
  children,
  disabled = false,
  interactionPolicy,
  value,
  ...viewProps
}: `AccordionItemProps`
  - returns: `React.JSX.Element`

## AccordionItemProps

Kind: `type`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| value | property | `string` | yes |  |

## AccordionMode

Kind: `unknown`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:6:1`

## AccordionMultipleProps

Kind: `type`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| collapsible | property | `undefined` | no |  |
| defaultValue | property | `readonly string[] \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onValueChange | property | `((value: readonly string[]) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| type | property | `"multiple"` | yes |  |
| value | property | `readonly string[] \| undefined` | no |  |

## AccordionProps

Kind: `unknown`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:29:1`

## AccordionSingleProps

Kind: `type`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| collapsible | property | `boolean \| undefined` | no |  |
| defaultValue | property | `string \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onValueChange | property | `((value: string \| undefined) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| type | property | `"single" \| undefined` | no |  |
| value | property | `string \| undefined` | no |  |

## AccordionTrigger

Kind: `function`
Module: `src/features/accordion/adapters/inbound/AccordionTrigger.tsx`
Source: `src/features/accordion/adapters/inbound/AccordionTrigger.tsx:10:1`

Renders the accessible button that toggles its owning accordion item.

### Signatures

- `({
  children,
  disabled = false,
  interactionPolicy,
  ...pressableProps
}: AccordionTriggerProps) => React.JSX.Element`
  - {
  children,
  disabled = false,
  interactionPolicy,
  ...pressableProps
}: `AccordionTriggerProps`
  - returns: `React.JSX.Element`

## AccordionTriggerProps

Kind: `type`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| android_disableSound | property | `boolean \| undefined` | no |  |
| android_ripple | property | `PressableAndroidRippleConfig \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| blockNativeResponder | property | `boolean \| undefined` | no |  |
| cancelable | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode \| ((state: import("react-native").PressableStateCallbackType) => React.ReactNode)` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| delayHoverIn | property | `number \| undefined` | no |  |
| delayHoverOut | property | `number \| undefined` | no |  |
| delayLongPress | property | `number \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onHoverIn | property | `((event: MouseEvent) => unknown) \| undefined` | no |  |
| onHoverOut | property | `((event: MouseEvent) => unknown) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPressIn | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onPressMove | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onPressOut | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| pressRetentionOffset | property | `RectOrSize \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| ((state: PressableStateCallbackType) => ViewStyleProp) \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| testOnly_pressed | property | `boolean \| undefined` | no |  |
| unstable_pressDelay | property | `number \| undefined` | no |  |

## ActionSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:87:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| danger | property | `RoleSemantics` | yes |  |
| neutral | property | `RoleSemantics` | yes |  |
| primary | property | `RoleSemantics` | yes |  |

## AppBar

Kind: `function`
Module: `src/features/app-bar/adapters/inbound/AppBar.tsx`
Source: `src/features/app-bar/adapters/inbound/AppBar.tsx:10:1`

Renders application chrome with optional safe-area padding and leading/trailing slots.

### Signatures

- `({
  leading,
  trailing,
  children,
  safeAreaTop = true,
  divider = false,
  contentStyle,
  bg,
  safeArea,
  style,
  ...props
}: AppBarProps) => React.JSX.Element`
  - {
  leading,
  trailing,
  children,
  safeAreaTop = true,
  divider = false,
  contentStyle,
  bg,
  safeArea,
  style,
  ...props
}: `AppBarProps`
  - returns: `React.JSX.Element`

## AppBarProps

Kind: `type`
Module: `src/types/app-bar.ts`
Source: `src/types/app-bar.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| contentStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| divider | property | `boolean \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| leading | property | `React.ReactNode` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLayout | property | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| safeAreaTop | property | `boolean \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| trailing | property | `React.ReactNode` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## BackgroundCornerRadii

Kind: `unknown`
Module: `src/types/background.ts`
Source: `src/types/background.ts:84:1`

## BackgroundGradientColors

Kind: `unknown`
Module: `src/types/background.ts`
Source: `src/types/background.ts:24:1`

## BackgroundGradientLocations

Kind: `unknown`
Module: `src/types/background.ts`
Source: `src/types/background.ts:27:1`

## BackgroundGradientPoint

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## BackgroundImagePosition

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## BackgroundLayer

Kind: `unknown`
Module: `src/types/background.ts`
Source: `src/types/background.ts:57:1`

## Badge

Kind: `function`
Module: `src/features/badge/adapters/inbound/Badge.tsx`
Source: `src/features/badge/adapters/inbound/Badge.tsx:11:1`

Renders compact semantic status or metadata content.

### Signatures

- `({
  content,
  variant = 'soft',
  color = 'primary',
  size = 's',
  testID,
}: BadgeProps) => React.JSX.Element`
  - {
  content,
  variant = 'soft',
  color = 'primary',
  size = 's',
  testID,
}: `BadgeProps`
  - returns: `React.JSX.Element`

## BadgeProps

Kind: `type`
Module: `src/types/badge.ts`
Source: `src/types/badge.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| content | property | `React.ReactNode` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| variant | property | `"outline" \| "soft" \| "solid" \| undefined` | no |  |

## BorderSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:73:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `string` | yes |  |
| divider | property | `string` | yes |  |
| focus | property | `string` | yes |  |
| strong | property | `string` | yes |  |
| subtle | property | `string` | yes |  |

## Breakpoint

Kind: `unknown`
Module: `src/core/responsive/types.ts`
Source: `src/core/responsive/types.ts:3:1`

## BREAKPOINT_ORDER

Kind: `value`
Module: `src/core/responsive/breakpoints.ts`
Source: `src/core/responsive/breakpoints.ts:9:14`

## BREAKPOINTS

Kind: `value`
Module: `src/core/responsive/breakpoints.ts`
Source: `src/core/responsive/breakpoints.ts:1:14`

## Button

Kind: `function`
Module: `src/features/button/adapters/inbound/Button.tsx`
Source: `src/features/button/adapters/inbound/Button.tsx:7:1`

Renders the primary Surface action control with semantic visual states.

### Signatures

- `(props: ButtonProps) => import("react").JSX.Element`
  - props: `ButtonProps`
  - returns: `import("react").JSX.Element`

## ButtonIconSpec

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:11:1`

## ButtonLabelWeight

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:12:1`

## ButtonOrientation

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:13:1`

## ButtonProps

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:41:1`

## Card

Kind: `function`
Module: `src/features/card/adapters/inbound/Card.tsx`
Source: `src/features/card/adapters/inbound/Card.tsx:11:1`

Renders a themed content card with optional interactive press states.

### Signatures

- `({
  children,
  variant = 'default',
  onPress,
  disabled = false,
  testID,
  style,
  ...props
}: CardProps) => React.JSX.Element`
  - {
  children,
  variant = 'default',
  onPress,
  disabled = false,
  testID,
  style,
  ...props
}: `CardProps`
  - returns: `React.JSX.Element`

## CardProps

Kind: `type`
Module: `src/types/card.ts`
Source: `src/types/card.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLayout | property | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| variant | property | `SurfaceVariant \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Checkbox

Kind: `function`
Module: `src/features/form/checkbox/adapters/inbound/Checkbox.tsx`
Source: `src/features/form/checkbox/adapters/inbound/Checkbox.tsx:22:1`

Renders a controlled or uncontrolled accessible checkbox.

### Signatures

- `({
  accessibilityLabel,
  checked,
  children,
  color = 'primary',
  defaultChecked = false,
  disabled = false,
  invalid = false,
  onCheckedChange,
  readOnly = false,
  size = 'm',
  testID,
  ...buttonProps
}: CheckboxProps) => React.JSX.Element`
  - {
  accessibilityLabel,
  checked,
  children,
  color = 'primary',
  defaultChecked = false,
  disabled = false,
  invalid = false,
  onCheckedChange,
  readOnly = false,
  size = 'm',
  testID,
  ...buttonProps
}: `CheckboxProps`
  - returns: `React.JSX.Element`

## CheckboxProps

Kind: `type`
Module: `src/types/checkbox.ts`
Source: `src/types/checkbox.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHasPopup | property | `"menu" \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| checked | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultChecked | property | `boolean \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onCheckedChange | property | `((checked: boolean) => void) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## ColorBackgroundLayer

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `ColorValue` | yes |  |
| type | property | `"color"` | yes |  |

## ContentSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:62:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `string` | yes |  |
| disabled | property | `string` | yes |  |
| icon | property | `string` | yes |  |
| inverse | property | `string` | yes |  |
| link | property | `string` | yes |  |
| muted | property | `string` | yes |  |
| subtle | property | `string` | yes |  |
| visited | property | `string` | yes |  |

## ControlContent

Kind: `unknown`
Module: `src/types/geometry.ts`
Source: `src/types/geometry.ts:4:1`

## ControlSize

Kind: `unknown`
Module: `src/types/control.ts`
Source: `src/types/control.ts:1:1`

## createTheme

Kind: `function`
Module: `src/features/theme/application/use-cases/createTheme.ts`
Source: `src/features/theme/application/use-cases/createTheme.ts:16:1`

Resolve canonical theme source into a normal or inverted Surface runtime theme.

### Signatures

- `(config?: ThemeConfig, mode?: "light" | "dark", activeFontId?: string | null | undefined, inverted?: boolean) => SurfaceTheme`
  - activeFontId: `string | null | undefined` (optional)
  - config: `ThemeConfig` (optional)
  - inverted: `boolean` (optional)
  - mode: `"light" | "dark"` (optional)
  - returns: `SurfaceTheme`

## Density

Kind: `unknown`
Module: `src/types/geometry.ts`
Source: `src/types/geometry.ts:7:1`

## DensityRecipe

Kind: `type`
Module: `src/types/geometry.ts`
Source: `src/types/geometry.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cardPadding | property | `number` | yes |  |
| cardRadius | property | `number` | yes |  |
| controlSize | property | `ControlSize` | yes |  |
| fieldSize | property | `ControlSize` | yes |  |
| groupGap | property | `number` | yes |  |
| relatedGap | property | `number` | yes |  |
| sectionGap | property | `number` | yes |  |

## Divider

Kind: `function`
Module: `src/features/layout/adapters/inbound/Divider.tsx`
Source: `src/features/layout/adapters/inbound/Divider.tsx:8:1`

Renders a horizontal or vertical separator using layout tokens.

### Signatures

- `({
  orientation = 'horizontal',
  color = 'border',
  thickness = 1,
  ...props
}: DividerProps) => React.JSX.Element`
  - {
  orientation = 'horizontal',
  color = 'border',
  thickness = 1,
  ...props
}: `DividerProps`
  - returns: `React.JSX.Element`

## DividerProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:108:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `ColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLayout | property | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| orientation | property | `"horizontal" \| "vertical" \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| thickness | property | `number \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Field

Kind: `function`
Module: `src/features/form/field/adapters/inbound/Field.tsx`
Source: `src/features/form/field/adapters/inbound/Field.tsx:13:1`

Composes a control with its label and helper or error message.

### Signatures

- `({
  children,
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  invalid = false,
  readOnly = false,
  testID,
}: FieldProps) => React.JSX.Element`
  - {
  children,
  label,
  helperText,
  errorText,
  required = false,
  disabled = false,
  invalid = false,
  readOnly = false,
  testID,
}: `FieldProps`
  - returns: `React.JSX.Element`

## FieldFrame

Kind: `function`
Module: `src/features/form/text-input/adapters/inbound/FieldFrame.tsx`
Source: `src/features/form/text-input/adapters/inbound/FieldFrame.tsx:9:1`

Renders the shared field chrome and accessory slots around a supplied control.

### Signatures

- `(props: FieldFrameProps) => import("react").JSX.Element`
  - props: `FieldFrameProps`
  - returns: `import("react").JSX.Element`

## FieldFrameProps

Kind: `type`
Module: `src/types/field-frame.ts`
Source: `src/types/field-frame.ts:6:1`

Presentation contract for the shared input and selection field frame.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| disabled | property | `boolean \| undefined` | no |  |
| focused | property | `boolean \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| leadingAccessory | property | `React.ReactNode` | no |  |
| leadingAccessoryWidth | property | `number \| undefined` | no |  |
| multiline | property | `boolean \| undefined` | no |  |
| numberOfLines | property | `number \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| trailingAccessory | property | `React.ReactNode` | no |  |
| trailingAccessoryWidth | property | `number \| undefined` | no |  |

## FieldProps

Kind: `type`
Module: `src/types/field.ts`
Source: `src/types/field.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| errorText | property | `React.ReactNode` | no |  |
| helperText | property | `React.ReactNode` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## FontIconSource

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:14:1`

## FontProvider

Kind: `function`
Module: `src/features/font/adapters/inbound/FontProvider.tsx`
Source: `src/features/font/adapters/inbound/FontProvider.tsx:8:1`

Provide loaded-font state and the active font id to Surface theme composition.

### Signatures

- `({
  fontsLoaded,
  activeFontId: initialActiveFontId = null,
  children,
  onActiveFontChange,
  registerRuntimeFont,
}: FontProviderProps) => import("react").JSX.Element`
  - {
  fontsLoaded,
  activeFontId: initialActiveFontId = null,
  children,
  onActiveFontChange,
  registerRuntimeFont,
}: `FontProviderProps`
  - returns: `import("react").JSX.Element`

## FontProviderProps

Kind: `type`
Module: `src/types/font.ts`
Source: `src/types/font.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeFontId | property | `string \| null \| undefined` | no |  |
| children | property | `ReactNode` | yes |  |
| fontsLoaded | property | `boolean` | yes |  |
| onActiveFontChange | property | `((id: string) => void) \| undefined` | no |  |
| registerRuntimeFont | property | `RuntimeFontRegistration \| undefined` | no |  |

## FontRuntime

Kind: `type`
Module: `src/types/font.ts`
Source: `src/types/font.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeFontId | property | `string \| null` | yes |  |
| fontsLoaded | property | `boolean` | yes |  |
| registerRuntimeFont | property | `RuntimeFontRegistration \| undefined` | no |  |
| setActiveFontId | property | `(id: string) => void` | yes |  |

## FontWeight

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:137:1`

## getBreakpointFromWidth

Kind: `function`
Module: `src/core/responsive/getBreakpointFromWidth.ts`
Source: `src/core/responsive/getBreakpointFromWidth.ts:4:1`

### Signatures

- `(width: number) => "base" | "lg" | "md" | "sm" | "xl"`
  - width: `number`
  - returns: `"base" | "lg" | "md" | "sm" | "xl"`

## GradientBackgroundLayer

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colors | property | `BackgroundGradientColors<ColorValue>` | yes |  |
| end | property | `BackgroundGradientPoint \| undefined` | no |  |
| locations | property | `BackgroundGradientLocations \| undefined` | no |  |
| start | property | `BackgroundGradientPoint \| undefined` | no |  |
| type | property | `"gradient"` | yes |  |

## GradientRenderer

Kind: `unknown`
Module: `src/types/background.ts`
Source: `src/types/background.ts:70:1`

## GradientRendererProps

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:60:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| colors | property | `BackgroundGradientColors<string>` | yes |  |
| end | property | `BackgroundGradientPoint \| undefined` | no |  |
| locations | property | `BackgroundGradientLocations \| undefined` | no |  |
| start | property | `BackgroundGradientPoint \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |

## GradientRendererProvider

Kind: `function`
Module: `src/features/background/adapters/inbound/GradientRendererProvider.tsx`
Source: `src/features/background/adapters/inbound/GradientRendererProvider.tsx:8:1`

Supplies the host gradient renderer; Surface never renders gradients itself.

### Signatures

- `({ children, renderer }: GradientRendererProviderProps) => React.JSX.Element`
  - { children, renderer }: `GradientRendererProviderProps`
  - returns: `React.JSX.Element`

## GradientRendererProviderProps

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:72:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| renderer | property | `GradientRenderer` | yes |  |

## Grid

Kind: `function`
Module: `src/features/layout/adapters/inbound/Grid.tsx`
Source: `src/features/layout/adapters/inbound/Grid.tsx:13:1`

Lays out children in a wrapping grid that responds to its own available width.

### Signatures

- `({
  children,
  cols,
  gap = 0,
  rowGap,
  colGap,
  minItemWidth,
  ...props
}: GridProps) => React.JSX.Element`
  - {
  children,
  cols,
  gap = 0,
  rowGap,
  colGap,
  minItemWidth,
  ...props
}: `GridProps`
  - returns: `React.JSX.Element`

## GridProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:114:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| colGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| cols | property | `Responsive<number> \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minItemWidth | property | `Responsive<number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLayout | property | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Heading

Kind: `function`
Module: `src/features/typography/adapters/inbound/Heading.tsx`
Source: `src/features/typography/adapters/inbound/Heading.tsx:9:1`

Renders a semantic heading using Surface typography tokens.

### Signatures

- `({
  text,
  children,
  level = 2,
  align,
  color,
  emphasis = 'default',
  numberOfLines,
  testID,
}: HeadingProps) => React.JSX.Element`
  - {
  text,
  children,
  level = 2,
  align,
  color,
  emphasis = 'default',
  numberOfLines,
  testID,
}: `HeadingProps`
  - returns: `React.JSX.Element`

## HeadingLevel

Kind: `unknown`
Module: `src/types/typography.ts`
Source: `src/types/typography.ts:10:1`

## HeadingProps

Kind: `type`
Module: `src/types/typography.ts`
Source: `src/types/typography.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `"auto" \| "justify" \| "left" \| "right" \| "center" \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| emphasis | property | `"default" \| "subtle" \| "muted" \| "inverse" \| undefined` | no |  |
| i18nKey | property | `string \| undefined` | no |  |
| level | property | `HeadingLevel \| undefined` | no |  |
| numberOfLines | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| text | property | `string \| undefined` | no |  |

## Icon

Kind: `function`
Module: `src/features/icon/adapters/inbound/Icon.tsx`
Source: `src/features/icon/adapters/inbound/Icon.tsx:7:1`

Renders a theme-aware font or SVG icon through the portable icon adapter.

### Signatures

- `(props: IconProps) => import("react").JSX.Element`
  - props: `IconProps`
  - returns: `import("react").JSX.Element`

## IconButton

Kind: `function`
Module: `src/features/button/adapters/inbound/IconButton.tsx`
Source: `src/features/button/adapters/inbound/IconButton.tsx:9:1`

Renders a compact accessible icon-only action control through the canonical Button.

### Signatures

- `({ icon, variant = 'ghost', ...props }: IconButtonProps) => React.JSX.Element`
  - { icon, variant = 'ghost', ...props }: `IconButtonProps`
  - returns: `React.JSX.Element`

## IconButtonProps

Kind: `type`
Module: `src/types/button.ts`
Source: `src/types/button.ts:43:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHasPopup | property | `"menu" \| undefined` | no |  |
| accessibilityLabel | property | `string` | yes |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| icon | property | `IconSource` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| onPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| variant | property | `ButtonVariant \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## IconProps

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:41:1`

## IconProvider

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:7:1`

## IconSource

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:33:1`

## IconVariant

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:10:1`

## Image

Kind: `function`
Module: `src/features/image/adapters/inbound/Image.tsx`
Source: `src/features/image/adapters/inbound/Image.tsx:15:1`

Renders a token-aware accessible image with optional fallback source.

### Signatures

- `({
  source,
  fallbackSource,
  alt,
  accessibilityLabel,
  width,
  height,
  aspectRatio,
  fit,
  resizeMode,
  radius,
  style,
  testID,
  onError,
}: ImageProps) => React.JSX.Element | null`
  - {
  source,
  fallbackSource,
  alt,
  accessibilityLabel,
  width,
  height,
  aspectRatio,
  fit,
  resizeMode,
  radius,
  style,
  testID,
  onError,
}: `ImageProps`
  - returns: `React.JSX.Element | null`

## ImageBackgroundLayer

Kind: `type`
Module: `src/types/background.ts`
Source: `src/types/background.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fit | property | `"none" \| "center" \| "stretch" \| "contain" \| "cover" \| undefined` | no |  |
| position | property | `BackgroundImagePosition \| undefined` | no |  |
| source | property | `SurfaceImageSource` | yes |  |
| type | property | `"image"` | yes |  |

## ImageFit

Kind: `unknown`
Module: `src/types/image.ts`
Source: `src/types/image.ts:12:1`

## ImageProps

Kind: `type`
Module: `src/types/image.ts`
Source: `src/types/image.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| alt | property | `string \| undefined` | no |  |
| aspectRatio | property | `number \| undefined` | no |  |
| fallbackSource | property | `SurfaceImageSource \| null \| undefined` | no |  |
| fit | property | `ImageResizeMode \| undefined` | no |  |
| height | property | `string \| number \| undefined` | no |  |
| onError | property | `((event: import("react-native").ImageErrorEvent) => void) \| undefined` | no |  |
| radius | property | `string \| number \| undefined` | no |  |
| resizeMode | property | `ImageResizeMode \| undefined` | no |  |
| source | property | `SurfaceImageSource \| null \| undefined` | no |  |
| style | property | `StyleProp<ImageStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| width | property | `string \| number \| undefined` | no |  |

## InputModality

Kind: `unknown`
Module: `src/types/geometry.ts`
Source: `src/types/geometry.ts:21:1`

## InteractionPolicy

Kind: `unknown`
Module: `src/types/interactionPolicy.ts`
Source: `src/types/interactionPolicy.ts:1:1`

## InteractionPolicyProps

Kind: `type`
Module: `src/types/interactionPolicy.ts`
Source: `src/types/interactionPolicy.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |

## InteractionTarget

Kind: `type`
Module: `src/types/geometry.ts`
Source: `src/types/geometry.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| floor | property | `number` | yes |  |
| modality | property | `InputModality` | yes |  |
| size | property | `number` | yes |  |

## KeyboardAvoidingView

Kind: `function`
Module: `src/features/keyboard-avoiding-view/adapters/inbound/KeyboardAvoidingView.tsx`
Source: `src/features/keyboard-avoiding-view/adapters/inbound/KeyboardAvoidingView.tsx:7:1`

Preserves React Native keyboard avoidance behind the stable Surface feature boundary.

### Signatures

- `(props: import("react-native").KeyboardAvoidingViewProps) => React.JSX.Element`
  - props: `import("react-native").KeyboardAvoidingViewProps`
  - returns: `React.JSX.Element`

## KeyboardAvoidingViewBehavior

Kind: `unknown`
Module: `src/types/keyboard-avoiding-view.ts`
Source: `src/types/keyboard-avoiding-view.ts:3:1`

## KeyboardAvoidingViewProps

Kind: `unknown`
Module: `src/types/keyboard-avoiding-view.ts`
Source: `src/types/keyboard-avoiding-view.ts:6:1`

## List

Kind: `function`
Module: `src/features/list/adapters/inbound/List.tsx`
Source: `src/features/list/adapters/inbound/List.tsx:12:1`

Renders ordered or grouped items with one Surface list API. Data lists scroll and
virtualize by default; embedded children use the same row presentation without owning
a scroll container. Use scrollEnabled to explicitly designate the scroll owner.

### Signatures

- `(props: ListProps<T>) => React.JSX.Element`
  - props: `ListProps<T>`
  - returns: `React.JSX.Element`

## ListItem

Kind: `function`
Module: `src/features/list/adapters/inbound/ListItem.tsx`
Source: `src/features/list/adapters/inbound/ListItem.tsx:16:1`

Renders a static or interactive list item with shared row geometry and interaction states.

### Signatures

- `(props: ListItemProps) => React.JSX.Element`
  - props: `ListItemProps`
  - returns: `React.JSX.Element`

## ListItemProps

Kind: `unknown`
Module: `src/types/list.ts`
Source: `src/types/list.ts:75:1`

## ListProps

Kind: `unknown`
Module: `src/types/list.ts`
Source: `src/types/list.ts:43:1`

## ListSection

Kind: `type`
Module: `src/types/list.ts`
Source: `src/types/list.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| data | property | `readonly T[]` | yes |  |
| key | property | `string` | yes |  |
| title | property | `React.ReactNode` | no |  |

## MenuButton

Kind: `function`
Module: `src/features/button/adapters/inbound/MenuButton.tsx`
Source: `src/features/button/adapters/inbound/MenuButton.tsx:9:1`

Opens a related action menu through a single canonical Button.

### Signatures

- `({
  actions,
  closeOnSelect,
  dismiss,
  interactionPolicy,
  ...props
}: MenuButtonProps) => React.JSX.Element`
  - {
  actions,
  closeOnSelect,
  dismiss,
  interactionPolicy,
  ...props
}: `MenuButtonProps`
  - returns: `React.JSX.Element`

## MenuButtonProps

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:61:1`

Button whose sole action is to open a menu.

## Modal

Kind: `function`
Module: `src/features/modal/adapters/inbound/Modal.tsx`
Source: `src/features/modal/adapters/inbound/Modal.tsx:18:1`

React Native `Modal` whose `backdropColor` also accepts a swatch reference from the active theme.
Every other prop, including `ref`, and every React Native color value reaches React Native
unchanged. A breakpoint record is rejected with a `TypeError`.

### Signatures

- `({
  backdropColor,
  ...props
}: Omit<import("react-native").ModalProps, "backdropColor"> & { backdropColor?: import("react-native").ModalProps["backdropColor"] | import("@ankhorage/contracts").ThemeColorSwatchReference; } & Pick<Omit<Readonly<{ ref?: React.Ref<import("react-native").ModalInstance> | undefined; }>, keyof import("react-native").ViewProps | keyof import("react-native").ModalPropsIOS | keyof import("react-native").ModalPropsAndroid | keyof import("react-native").ModalBaseProps> & Omit<import("react-native").ModalProps, never>, "ref">) => import("react").JSX.Element`
  - {
  backdropColor,
  ...props
}: `Omit<import("react-native").ModalProps, "backdropColor"> & { backdropColor?: import("react-native").ModalProps["backdropColor"] | import("@ankhorage/contracts").ThemeColorSwatchReference; } & Pick<Omit<Readonly<{ ref?: React.Ref<import("react-native").ModalInstance> | undefined; }>, keyof import("react-native").ViewProps | keyof import("react-native").ModalPropsIOS | keyof import("react-native").ModalPropsAndroid | keyof import("react-native").ModalBaseProps> & Omit<import("react-native").ModalProps, never>, "ref">`
  - returns: `import("react").JSX.Element`

## ModalProps

Kind: `unknown`
Module: `src/types/modal.ts`
Source: `src/types/modal.ts:6:1`

## NeutralSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bg | property | `string` | yes |  |
| bgSubtle | property | `string` | yes |  |
| border | property | `string` | yes |  |
| borderStrong | property | `string` | yes |  |
| disabledBg | property | `string` | yes |  |
| disabledText | property | `string` | yes |  |
| divider | property | `string` | yes |  |
| surface | property | `string` | yes |  |
| surfaceActive | property | `string` | yes |  |
| surfaceHover | property | `string` | yes |  |
| text | property | `string` | yes |  |
| textMuted | property | `string` | yes |  |
| textSubtle | property | `string` | yes |  |

## Popover

Kind: `function`
Module: `src/features/popover/adapters/inbound/Popover.tsx`
Source: `src/features/popover/adapters/inbound/Popover.tsx:10:1`

Renders anchored overlay content through the shared Surface overlay stack.

### Signatures

- `(props: PopoverProps) => React.JSX.Element`
  - props: `PopoverProps`
  - returns: `React.JSX.Element`

## PopoverAnchorRenderProps

Kind: `type`
Module: `src/types/popover.ts`
Source: `src/types/popover.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| close | property | `() => void` | yes |  |
| open | property | `boolean` | yes |  |
| toggle | property | `() => void` | yes |  |

## PopoverMenu

Kind: `function`
Module: `src/features/popover-menu/adapters/inbound/PopoverMenu.tsx`
Source: `src/features/popover-menu/adapters/inbound/PopoverMenu.tsx:18:1`

Presents an anchored action menu using the shared Popover capability.

### Signatures

- `({
  trigger,
  actions,
  dismiss,
  closeOnSelect = true,
  interactionPolicy = 'enabled',
  testID,
}: PopoverMenuProps) => React.JSX.Element`
  - {
  trigger,
  actions,
  dismiss,
  closeOnSelect = true,
  interactionPolicy = 'enabled',
  testID,
}: `PopoverMenuProps`
  - returns: `React.JSX.Element`

## PopoverMenuAction

Kind: `type`
Module: `src/types/popoverMenu.ts`
Source: `src/types/popoverMenu.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activate | property | `(() => void) \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| id | property | `string` | yes |  |
| intent | property | `PopoverMenuActionIntent \| undefined` | no |  |
| leading | property | `React.ReactNode` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |
| trailing | property | `React.ReactNode` | no |  |

## PopoverMenuActionIntent

Kind: `unknown`
Module: `src/types/popoverMenu.ts`
Source: `src/types/popoverMenu.ts:6:1`

## PopoverMenuProps

Kind: `type`
Module: `src/types/popoverMenu.ts`
Source: `src/types/popoverMenu.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `readonly PopoverMenuAction[]` | yes |  |
| closeOnSelect | property | `boolean \| undefined` | no |  |
| dismiss | property | `(() => void) \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| trigger | property | `(controls: PopoverAnchorRenderProps) => React.ReactNode` | yes |  |

## PopoverPlacement

Kind: `unknown`
Module: `src/types/popover.ts`
Source: `src/types/popover.ts:5:1`

## PopoverProps

Kind: `type`
Module: `src/types/popover.ts`
Source: `src/types/popover.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| anchor | property | `(controls: PopoverAnchorRenderProps) => React.ReactNode` | yes |  |
| children | property | `React.ReactNode` | no |  |
| closeOnOutsidePress | property | `boolean \| undefined` | no |  |
| defaultOpen | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| offset | property | `number \| undefined` | no |  |
| onOpenChange | property | `((open: boolean) => void) \| undefined` | no |  |
| open | property | `boolean \| undefined` | no |  |
| placement | property | `PopoverPlacement \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## Pressable

Kind: `function`
Module: `src/features/pressable/adapters/inbound/Pressable.tsx`
Source: `src/features/pressable/adapters/inbound/Pressable.tsx:20:1`

Renders the token-aware Surface adapter for React Native Pressable.

### Signatures

- `({
  children,
  disabled = false,
  feedback: configuredFeedback = 'auto',
  interactionPolicy = 'enabled',
  onPress,
  onLongPress,
  accessibilityHasPopup,
  accessibilityLabel,
  accessibilityRole = 'button',
  accessibilityState,
  style,
  testID,
  ...props
}: PressableProps) => React.JSX.Element`
  - {
  children,
  disabled = false,
  feedback: configuredFeedback = 'auto',
  interactionPolicy = 'enabled',
  onPress,
  onLongPress,
  accessibilityHasPopup,
  accessibilityLabel,
  accessibilityRole = 'button',
  accessibilityState,
  style,
  testID,
  ...props
}: `PressableProps`
  - returns: `React.JSX.Element`

## PressableFeedback

Kind: `unknown`
Module: `src/types/pressable.ts`
Source: `src/types/pressable.ts:9:1`

## PressableProps

Kind: `type`
Module: `src/types/pressable.ts`
Source: `src/types/pressable.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHasPopup | property | `"menu" \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode \| ((state: InteractionState) => React.ReactNode)` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| onPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## RadioButton

Kind: `function`
Module: `src/features/form/radio/adapters/inbound/RadioButton.tsx`
Source: `src/features/form/radio/adapters/inbound/RadioButton.tsx:22:1`

Renders one accessible radio button with text or structured label content.

### Signatures

- `({
  accessibilityLabel,
  checked,
  children,
  color = 'primary',
  defaultChecked = false,
  disabled = false,
  invalid = false,
  onCheckedChange,
  readOnly = false,
  size = 'm',
  testID,
  ...buttonProps
}: RadioButtonProps) => React.JSX.Element`
  - {
  accessibilityLabel,
  checked,
  children,
  color = 'primary',
  defaultChecked = false,
  disabled = false,
  invalid = false,
  onCheckedChange,
  readOnly = false,
  size = 'm',
  testID,
  ...buttonProps
}: `RadioButtonProps`
  - returns: `React.JSX.Element`

## RadioButtonProps

Kind: `type`
Module: `src/types/radioButton.ts`
Source: `src/types/radioButton.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHasPopup | property | `"menu" \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| checked | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultChecked | property | `boolean \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onCheckedChange | property | `((checked: boolean) => void) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## ReactNativeWebStyleSheet

Kind: `function`
Module: `src/features/layout/adapters/inbound/ReactNativeWebStyleSheet.tsx`
Source: `src/features/layout/adapters/inbound/ReactNativeWebStyleSheet.tsx:10:1`

Snapshots and hoists React Native Web's stylesheet after the server-rendered Surface content.

### Signatures

- `() => React.JSX.Element | null`
  - returns: `React.JSX.Element | null`

## resolveControlSize

Kind: `function`
Module: `src/internal/resolvers/resolveControlSize.ts`
Source: `src/internal/resolvers/resolveControlSize.ts:23:1`

Resolves the canonical geometry of one control size. `minHeight` is the visible outer height
including the border; vertical padding is what remains around one line of the content role.

### Signatures

- `(theme: SurfaceTheme, size?: ControlSize, content?: ControlContent) => ResolvedControlSize`
  - content: `ControlContent` (optional)
  - size: `ControlSize` (optional)
  - theme: `SurfaceTheme`
  - returns: `ResolvedControlSize`

## ResolvedControlSize

Kind: `type`
Module: `src/internal/resolvers/resolveControlSize.ts`
Source: `src/internal/resolvers/resolveControlSize.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| borderRadius | property | `number` | yes |  |
| borderWidth | property | `number` | yes |  |
| iconGap | property | `number` | yes |  |
| iconSize | property | `number` | yes |  |
| minHeight | property | `number` | yes |  |
| paddingHorizontal | property | `number` | yes |  |
| paddingVertical | property | `number` | yes |  |
| textVariant | property | `"body" \| "label"` | yes |  |

## resolveDensityRecipe

Kind: `function`
Module: `src/internal/resolvers/resolveDensityRecipe.ts`
Source: `src/internal/resolvers/resolveDensityRecipe.ts:8:1`

Selects the size, spacing and radius roles of one density. Density picks tokens; it never scales
them, and it leaves type roles and interaction targets unchanged.

### Signatures

- `(theme: SurfaceTheme, density?: Density) => DensityRecipe`
  - density: `Density` (optional)
  - theme: `SurfaceTheme`
  - returns: `DensityRecipe`

## resolveIconSize

Kind: `function`
Module: `src/internal/resolvers/resolveIconSize.ts`
Source: `src/internal/resolvers/resolveIconSize.ts:6:1`

### Signatures

- `(theme: SurfaceTheme, size?: ControlSize) => number`
  - size: `ControlSize` (optional)
  - theme: `SurfaceTheme`
  - returns: `number`

## resolveInteractionTarget

Kind: `function`
Module: `src/internal/resolvers/resolveInteractionTarget.ts`
Source: `src/internal/resolvers/resolveInteractionTarget.ts:5:1`

Resolves the effective target edge length; only a positively fine pointer relaxes it.

### Signatures

- `(modality?: InputModality) => InteractionTarget`
  - modality: `InputModality` (optional)
  - returns: `InteractionTarget`

## resolvePageGutter

Kind: `function`
Module: `src/internal/resolvers/resolvePageGutter.ts`
Source: `src/internal/resolvers/resolvePageGutter.ts:5:1`

Resolves the page inline gutter for the actually available page or container width.

### Signatures

- `(theme: SurfaceTheme, availableWidth: number) => number`
  - availableWidth: `number`
  - theme: `SurfaceTheme`
  - returns: `number`

## resolveResponsive

Kind: `function`
Module: `src/core/responsive/resolve.ts`
Source: `src/core/responsive/resolve.ts:17:1`

Resolve a responsive value for the active breakpoint.

### Signatures

- `(value: Responsive<T> | undefined, breakpoint: "base" | "lg" | "md" | "sm" | "xl") => T | undefined`
  - breakpoint: `"base" | "lg" | "md" | "sm" | "xl"`
  - value: `Responsive<T> | undefined`
  - returns: `T | undefined`

## Responsive

Kind: `unknown`
Module: `src/core/responsive/types.ts`
Source: `src/core/responsive/types.ts:5:1`

## ResponsiveProvider

Kind: `function`
Module: `src/core/responsive/ResponsiveProvider.tsx`
Source: `src/core/responsive/ResponsiveProvider.tsx:8:1`

### Signatures

- `({ children }: { children: React.ReactNode; }) => React.JSX.Element`
  - { children }: `{ children: React.ReactNode; }`
  - returns: `React.JSX.Element`

## ResponsiveRuntime

Kind: `type`
Module: `src/core/responsive/types.ts`
Source: `src/core/responsive/types.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| breakpoint | property | `"base" \| "lg" \| "md" \| "sm" \| "xl"` | yes |  |
| width | property | `number` | yes |  |

## RoleSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| base | property | `string` | yes |  |
| disabledBg | property | `string` | yes |  |
| hover | property | `string` | yes |  |
| onDisabledText | property | `string` | yes |  |
| onHoverText | property | `string` | yes |  |
| onSoftActiveText | property | `string` | yes |  |
| onSoftHoverText | property | `string` | yes |  |
| onSoftText | property | `string` | yes |  |
| onSolidText | property | `string` | yes |  |
| onStrongText | property | `string` | yes |  |
| onSurfaceText | property | `string` | yes |  |
| outline | property | `string` | yes |  |
| softActive | property | `string` | yes |  |
| softBg | property | `string` | yes |  |
| softHover | property | `string` | yes |  |
| strong | property | `string` | yes |  |

## RuntimeFontGlyph

Kind: `function`
Module: `src/features/font/adapters/inbound/RuntimeFontGlyph.tsx`
Source: `src/features/font/adapters/inbound/RuntimeFontGlyph.tsx:11:1`

Renders one selected glyph after the native host has registered its verified Runtime font.

### Signatures

- `(props: RuntimeFontGlyphProps) => import("react").JSX.Element`
  - props: `RuntimeFontGlyphProps`
  - returns: `import("react").JSX.Element`

## RuntimeFontGlyphProps

Kind: `type`
Module: `src/types/font.ts`
Source: `src/types/font.ts:22:1`

Renders a selected observed glyph only after its verified Runtime font is registered.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `ColorValue \| undefined` | no |  |
| font | property | `RuntimeResolvedMediaAsset` | yes |  |
| glyph | property | `string` | yes |  |
| observation | property | `WebsiteRecognizedFontGlyphObservation` | yes |  |
| testID | property | `string \| undefined` | no |  |

## RuntimeFontRegistration

Kind: `unknown`
Module: `src/types/font.ts`
Source: `src/types/font.ts:16:1`

Registers one verified Runtime font with the native host under Surface's stable family name.

## SafeAreaEdge

Kind: `unknown`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:25:1`

## ScrollView

Kind: `function`
Module: `src/features/layout/adapters/inbound/ScrollView.tsx`
Source: `src/features/layout/adapters/inbound/ScrollView.tsx:14:1`

Renders the token-aware responsive Surface adapter for React Native ScrollView.

### Signatures

- `(props: ScrollViewProps) => React.JSX.Element`
  - props: `ScrollViewProps`
  - returns: `React.JSX.Element`

## ScrollViewProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:123:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| alwaysBounceHorizontal | property | `boolean \| undefined` | no |  |
| alwaysBounceVertical | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| automaticallyAdjustContentInsets | property | `boolean \| undefined` | no |  |
| automaticallyAdjustKeyboardInsets | property | `boolean \| undefined` | no |  |
| automaticallyAdjustsScrollIndicatorInsets | property | `boolean \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| bounces | property | `boolean \| undefined` | no |  |
| bouncesZoom | property | `boolean \| undefined` | no |  |
| canCancelContentTouches | property | `boolean \| undefined` | no |  |
| centerContent | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| contentContainerStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| contentInset | property | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no |  |
| contentInsetAdjustmentBehavior | property | `"never" \| "always" \| "automatic" \| "scrollableAxes" \| undefined` | no |  |
| contentOffset | property | `Readonly<{ x: number; y: number; }> \| undefined` | no |  |
| decelerationRate | property | `DecelerationRateType \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| directionalLockEnabled | property | `boolean \| undefined` | no |  |
| disableIntervalMomentum | property | `boolean \| undefined` | no |  |
| disableScrollViewPanResponder | property | `boolean \| undefined` | no |  |
| endFillColor | property | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| experimental_endDraggingSensitivityMultiplier | property | `number \| undefined` | no |  |
| fadingEdgeLength | property | `number \| { start: number; end: number; } \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| horizontal | property | `boolean \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| indicatorStyle | property | `"default" \| "black" \| "white" \| undefined` | no |  |
| innerViewRef | property | `React.Ref<import("../../../src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no |  |
| invertStickyHeaders | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| keyboardDismissMode | property | `"none" \| "on-drag" \| "interactive" \| undefined` | no |  |
| keyboardShouldPersistTaps | property | `"never" \| "always" \| "handled" \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maintainVisibleContentPosition | property | `Readonly<{ minIndexForVisible: number; autoscrollToTopThreshold?: number \| undefined; }> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maximumZoomScale | property | `number \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minimumZoomScale | property | `number \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nestedScrollEnabled | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onContentSizeChange | property | `((contentWidth: number, contentHeight: number) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyboardDidHide | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyboardDidShow | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyboardWillHide | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyboardWillShow | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMomentumScrollBegin | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onMomentumScrollEnd | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onRefresh | property | `(() => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onScroll | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onScrollBeginDrag | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onScrollEndDrag | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onScrollToTop | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| overScrollMode | property | `"auto" \| "never" \| "always" \| undefined` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pagingEnabled | property | `boolean \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| persistentScrollbar | property | `boolean \| undefined` | no |  |
| pinchGestureEnabled | property | `boolean \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| refreshControl | property | `React.JSX.Element \| undefined` | no |  |
| refreshing | property | `boolean \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| scrollEnabled | property | `boolean \| undefined` | no |  |
| scrollEventThrottle | property | `number \| undefined` | no |  |
| scrollIndicatorInsets | property | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no |  |
| scrollPerfTag | property | `string \| undefined` | no |  |
| scrollsChildToFocus | property | `boolean \| undefined` | no |  |
| scrollsToTop | property | `boolean \| undefined` | no |  |
| scrollToOverflowEnabled | property | `boolean \| undefined` | no |  |
| scrollViewRef | property | `React.Ref<ScrollViewInstance> \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| showsHorizontalScrollIndicator | property | `boolean \| undefined` | no |  |
| showsVerticalScrollIndicator | property | `boolean \| undefined` | no |  |
| snapToAlignment | property | `"center" \| "end" \| "start" \| undefined` | no |  |
| snapToEnd | property | `boolean \| undefined` | no |  |
| snapToInterval | property | `number \| undefined` | no |  |
| snapToOffsets | property | `readonly number[] \| undefined` | no |  |
| snapToStart | property | `boolean \| undefined` | no |  |
| StickyHeaderComponent | property | `StickyHeaderComponentType \| undefined` | no |  |
| stickyHeaderHiddenOnScroll | property | `boolean \| undefined` | no |  |
| stickyHeaderIndices | property | `readonly number[] \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |
| zoomScale | property | `number \| undefined` | no |  |

## SelectionSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:81:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| background | property | `string` | yes |  |
| border | property | `string` | yes |  |
| content | property | `string` | yes |  |

## Show

Kind: `function`
Module: `src/core/responsive/Show.tsx`
Source: `src/core/responsive/Show.tsx:14:1`

Conditionally renders one responsive subtree or its fallback.

### Signatures

- `({ when, children, fallback = null }: ShowProps) => React.JSX.Element`
  - { when, children, fallback = null }: `ShowProps`
  - returns: `React.JSX.Element`

## ShowProps

Kind: `type`
Module: `src/core/responsive/Show.tsx`
Source: `src/core/responsive/Show.tsx:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| fallback | property | `React.ReactNode` | no |  |
| when | property | `Responsive<boolean>` | yes |  |

## SplitButton

Kind: `function`
Module: `src/features/button/adapters/inbound/SplitButton.tsx`
Source: `src/features/button/adapters/inbound/SplitButton.tsx:12:1`

Combines a direct primary action with a distinct trigger for related menu actions.

### Signatures

- `({ actions, closeOnSelect, dismiss, ...props }: SplitButtonProps) => React.JSX.Element`
  - { actions, closeOnSelect, dismiss, ...props }: `SplitButtonProps`
  - returns: `React.JSX.Element`

## SplitButtonProps

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:68:1`

Button with separate primary action and related menu trigger.

## SUPPORTED_ICON_PROVIDERS

Kind: `value`
Module: `src/features/icon/constants.ts`
Source: `src/features/icon/constants.ts:3:14`

## Surface

Kind: `function`
Module: `src/features/surface/adapters/inbound/Surface.tsx`
Source: `src/features/surface/adapters/inbound/Surface.tsx:9:1`

Renders a themed content surface with semantic elevation and border variants.

### Signatures

- `({ variant = 'default', radius = 'm', style, ...props }: SurfaceProps) => React.JSX.Element`
  - { variant = 'default', radius = 'm', style, ...props }: `SurfaceProps`
  - returns: `React.JSX.Element`

## SURFACE_COLORS

Kind: `value`
Module: `src/constants/surfaceColor.ts`
Source: `src/constants/surfaceColor.ts:11:14`

## SURFACE_EMPHASES

Kind: `value`
Module: `src/constants/surfaceColor.ts`
Source: `src/constants/surfaceColor.ts:17:14`

## SURFACE_PALETTE_COLORS

Kind: `value`
Module: `src/constants/surfaceColor.ts`
Source: `src/constants/surfaceColor.ts:1:14`

## SURFACE_STATUS_COLORS

Kind: `value`
Module: `src/constants/surfaceColor.ts`
Source: `src/constants/surfaceColor.ts:9:14`

## SurfaceColor

Kind: `unknown`
Module: `src/types/surfaceColor.ts`
Source: `src/types/surfaceColor.ts:12:1`

## SurfaceColorDiagnostics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:127:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contrasts | property | `readonly SurfaceContrastDiagnostic[]` | yes |  |
| generated | property | `GeneratedThemeModeColors` | yes |  |
| mode | property | `ThemeColorMode` | yes |  |
| selections | property | `readonly SurfaceColorSelectionDiagnostic[]` | yes |  |
| semanticReferences | property | `SemanticColorReferenceMap` | yes |  |
| statusSwatches | property | `Record<"info" \| "success" \| "warning" \| "danger", ColorSwatchDiagnostics>` | yes |  |
| surfaceSeparation | property | `readonly SurfaceContrastDiagnostic[]` | yes |  |

## SurfaceColorSelectionDiagnostic

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:121:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| result | property | `ColorSwatchSelectionResult` | yes |  |

## SurfaceColorValue

Kind: `unknown`
Module: `src/types/surfaceColor.ts`
Source: `src/types/surfaceColor.ts:14:1`

## SurfaceContrastDiagnostic

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:111:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| background | property | `HexColor` | yes |  |
| contrast | property | `number` | yes |  |
| foreground | property | `HexColor` | yes |  |
| id | property | `string` | yes |  |
| minimumContrast | property | `number` | yes |  |
| passes | property | `boolean` | yes |  |

## SurfaceEmphasis

Kind: `unknown`
Module: `src/types/surfaceColor.ts`
Source: `src/types/surfaceColor.ts:15:1`

## SurfaceImageSource

Kind: `unknown`
Module: `src/types/image.ts`
Source: `src/types/image.ts:11:1`

## SurfacePaletteColor

Kind: `unknown`
Module: `src/types/surfaceColor.ts`
Source: `src/types/surfaceColor.ts:10:1`

## SurfaceProps

Kind: `type`
Module: `src/types/surface.ts`
Source: `src/types/surface.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLayout | property | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| variant | property | `SurfaceVariant \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## SurfaceSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `string` | yes |  |
| disabled | property | `string` | yes |  |
| inverse | property | `string` | yes |  |
| overlay | property | `string` | yes |  |
| raised | property | `string` | yes |  |
| scrim | property | `string` | yes |  |
| subtle | property | `string` | yes |  |
| sunken | property | `string` | yes |  |

## SurfaceStatusColor

Kind: `unknown`
Module: `src/types/surfaceColor.ts`
Source: `src/types/surfaceColor.ts:11:1`

## SurfaceTheme

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:252:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorDiagnostics | property | `SurfaceColorDiagnostics` | yes |  |
| colors | property | `{ [key: string]: string; accent: string; background: string; border: string; error: string; highlight: string; info: string; primary: string; quaternary: string; secondary: string; success: string; surface: string; tertiary: string; text: string; textSecondary: string; warning: string; }` | yes |  |
| colorSwatches | property | `Readonly<Record<string, ColorSwatch>>` | yes |  |
| config | property | `ContractsThemeConfig` | yes |  |
| inverted | property | `boolean \| undefined` | no |  |
| radii | property | `{ [key: string]: number; full: number; l: number; m: number; none: 0; s: number; }` | yes |  |
| roleSwatches | property | `ThemeRoleSwatches` | yes |  |
| semantics | property | `ThemeSemantics` | yes |  |
| shadows | property | `{ [key: string]: number; hard: number; medium: number; soft: number; }` | yes |  |
| spacing | property | `{ [key: string]: number; l: number; m: number; none: 0; s: number; sm: number; xl: number; xs: number; xxl: number; xxs: number; }` | yes |  |
| swatches | property | `GeneratedThemeSwatches` | yes |  |
| typography | property | `{ fonts: { italic: Record<FontWeight, string \| undefined>; normal: Record<FontWeight, string \| undefined>; }; headings: Record<1 \| 2 \| 3 \| 4 \| 5 \| 6, { lineHeight: number; size: number; weight: "bold" \| "medium" \| "regular" \| "semiBold"; }>; sizes: { "3xl": number; h1: number; h2: number; h3: number; h4: number; h5: number; h6: number; l: number; m: number; s: number; xl: number; xs: number; xxl: number; [key: string]: number; }; weights: { black: FontWeight; bold: FontWeight; extraBold: FontWeight; extraLight: FontWeight; light: FontWeight; medium: FontWeight; regular: FontWeight; semiBold: FontWeight; thin: FontWeight; }; }` | yes |  |

## SurfaceVariant

Kind: `unknown`
Module: `src/types/surface.ts`
Source: `src/types/surface.ts:3:1`

## SvgIconColorMode

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:12:1`

## SvgIconSource

Kind: `type`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorMode | property | `SvgIconColorMode \| undefined` | no |  |
| name | property | `undefined` | no |  |
| provider | property | `undefined` | no |  |
| source | property | `SurfaceImageSource` | yes |  |
| variant | property | `undefined` | no |  |

## Switch

Kind: `function`
Module: `src/features/form/switch/adapters/inbound/Switch.tsx`
Source: `src/features/form/switch/adapters/inbound/Switch.tsx:20:1`

Renders a controlled or uncontrolled accessible switch.

### Signatures

- `({
  children,
  checked,
  defaultChecked = false,
  onCheckedChange,
  color = 'primary',
  size = 'm',
  disabled = false,
  invalid = false,
  readOnly = false,
  accessibilityLabel,
  testID,
  ...props
}: SwitchProps) => React.JSX.Element`
  - {
  children,
  checked,
  defaultChecked = false,
  onCheckedChange,
  color = 'primary',
  size = 'm',
  disabled = false,
  invalid = false,
  readOnly = false,
  accessibilityLabel,
  testID,
  ...props
}: `SwitchProps`
  - returns: `React.JSX.Element`

## SwitchProps

Kind: `type`
Module: `src/types/switch.ts`
Source: `src/types/switch.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHasPopup | property | `"menu" \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| checked | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultChecked | property | `boolean \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onCheckedChange | property | `((checked: boolean) => void) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Tab

Kind: `function`
Module: `src/features/tabs/adapters/inbound/Tab.tsx`
Source: `src/features/tabs/adapters/inbound/Tab.tsx:15:1`

Renders one accessible selectable tab inside a Tabs context.

### Signatures

- `({
  value,
  children,
  disabled = false,
  interactionPolicy = 'enabled',
  testID,
  trailing,
}: TabProps) => React.JSX.Element`
  - {
  value,
  children,
  disabled = false,
  interactionPolicy = 'enabled',
  testID,
  trailing,
}: `TabProps`
  - returns: `React.JSX.Element`

## TabList

Kind: `function`
Module: `src/features/tabs/adapters/inbound/TabList.tsx`
Source: `src/features/tabs/adapters/inbound/TabList.tsx:20:1`

Renders the accessible tab list and owns keyboard focus navigation.

### Signatures

- `({ children, fill = false, testID }: TabListProps) => React.JSX.Element`
  - { children, fill = false, testID }: `TabListProps`
  - returns: `React.JSX.Element`

## TabListProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| fill | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## TabPanel

Kind: `function`
Module: `src/features/tabs/adapters/inbound/TabPanel.tsx`
Source: `src/features/tabs/adapters/inbound/TabPanel.tsx:12:1`

Renders the active content panel with the supplied View layout and tab accessibility linkage.

### Signatures

- `({ value, children, testID, style, ...layoutProps }: TabPanelProps) => React.JSX.Element | null`
  - { value, children, testID, style, ...layoutProps }: `TabPanelProps`
  - returns: `React.JSX.Element | null`

## TabPanelProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| value | property | `string` | yes |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## TabProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| trailing | property | `React.ReactNode` | no |  |
| value | property | `string` | yes |  |

## Tabs

Kind: `function`
Module: `src/features/tabs/adapters/inbound/Tabs.tsx`
Source: `src/features/tabs/adapters/inbound/Tabs.tsx:9:1`

Provides accessible tab selection and forwards View layout to the tab container.

### Signatures

- `({
  children,
  defaultValue,
  onValueChange,
  testID,
  value,
  variant,
  ...layoutProps
}: TabsProps) => React.JSX.Element`
  - {
  children,
  defaultValue,
  onValueChange,
  testID,
  value,
  variant,
  ...layoutProps
}: `TabsProps`
  - returns: `React.JSX.Element`

## TabsProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultValue | property | `string \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| onValueChange | property | `((value: string) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| value | property | `string \| undefined` | no |  |
| variant | property | `TabsVariant \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## TabsVariant

Kind: `unknown`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:6:1`

## Text

Kind: `function`
Module: `src/features/typography/adapters/inbound/Text.tsx`
Source: `src/features/typography/adapters/inbound/Text.tsx:9:1`

Renders body text using Surface semantic typography.

### Signatures

- `({
  children,
  i18nKey,
  variant = 'body',
  emphasis = 'default',
  color,
  align,
  weight,
  italic = false,
  numberOfLines,
  testID,
  style,
}: TextProps) => React.JSX.Element`
  - {
  children,
  i18nKey,
  variant = 'body',
  emphasis = 'default',
  color,
  align,
  weight,
  italic = false,
  numberOfLines,
  testID,
  style,
}: `TextProps`
  - returns: `React.JSX.Element`

## TextInput

Kind: `function`
Module: `src/features/form/text-input/adapters/inbound/TextInput.tsx`
Source: `src/features/form/text-input/adapters/inbound/TextInput.tsx:12:1`

Renders a token-aware text input with controlled interaction policy.

### Signatures

- `(props: TextInputProps) => React.JSX.Element`
  - props: `TextInputProps`
  - returns: `React.JSX.Element`

## TextInputProps

Kind: `type`
Module: `src/types/text-input.ts`
Source: `src/types/text-input.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| allowFontScaling | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| autoCapitalize | property | `AutoCapitalize \| undefined` | no |  |
| autoComplete | property | `"off" \| "name" \| "nickname" \| "username" \| "password" \| "2fa-app-otp" \| "additional-name" \| "address-line1" \| "address-line2" \| "birthdate-day" \| "birthdate-full" \| "birthdate-month" \| "birthdate-year" \| "cc-csc" \| "cc-exp" \| "cc-exp-day" \| "cc-exp-month" \| "cc-exp-year" \| "cc-number" \| "cc-name" \| "cc-given-name" \| "cc-middle-name" \| "cc-family-name" \| "cc-type" \| "country" \| "current-password" \| "email" \| "email-otp" \| "flight-confirmation-code" \| "flight-number" \| "family-name" \| "gender" \| "gift-card-number" \| "gift-card-pin" \| "given-name" \| "honorific-prefix" \| "honorific-suffix" \| "loyalty-account-number" \| "name-family" \| "name-given" \| "name-middle" \| "name-middle-initial" \| "name-prefix" \| "name-suffix" \| "new-password" \| "one-time-code" \| "organization" \| "organization-title" \| "password-new" \| "postal-address" \| "postal-address-country" \| "postal-address-dependent-locality" \| "postal-address-extended" \| "postal-address-extended-postal-code" \| "postal-address-locality" \| "postal-address-region" \| "postal-address-unit" \| "postal-code" \| "promo-code" \| "street-address" \| "sms-otp" \| "tel" \| "tel-country-code" \| "tel-national" \| "tel-device" \| "upi-vpa" \| "url" \| "wifi-password" \| "username-new" \| undefined` | no |  |
| autoCorrect | property | `boolean \| undefined` | no |  |
| autoFocus | property | `boolean \| undefined` | no |  |
| blurOnSubmit | property | `boolean \| undefined` | no |  |
| caretHidden | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| clearButtonMode | property | `"never" \| "while-editing" \| "unless-editing" \| "always" \| undefined` | no |  |
| clearTextOnFocus | property | `boolean \| undefined` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| contextMenuHidden | property | `boolean \| undefined` | no |  |
| cursorColor | property | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| dataDetectorTypes | property | `DataDetectorTypesType \| readonly DataDetectorTypesType[] \| undefined` | no |  |
| defaultValue | property | `string \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| disableFullscreenUI | property | `boolean \| undefined` | no |  |
| disableKeyboardShortcuts | property | `boolean \| undefined` | no |  |
| enablesReturnKeyAutomatically | property | `boolean \| undefined` | no |  |
| enterKeyHint | property | `EnterKeyHintTypeOptions \| undefined` | no |  |
| experimental_acceptDragAndDropTypes | property | `readonly string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| forwardedRef | property | `React.Ref<_TextInputInstance> \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| importantForAutofill | property | `"auto" \| "yes" \| "no" \| "noExcludeDescendants" \| "yesExcludeDescendants" \| undefined` | no |  |
| inlineImageLeft | property | `string \| undefined` | no |  |
| inlineImagePadding | property | `number \| undefined` | no |  |
| inputAccessoryViewButtonLabel | property | `string \| undefined` | no |  |
| inputAccessoryViewID | property | `string \| undefined` | no |  |
| inputMode | property | `InputModeOptions \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| keyboardAppearance | property | `"default" \| "light" \| "dark" \| undefined` | no |  |
| keyboardType | property | `KeyboardTypeOptions \| undefined` | no |  |
| leadingAccessory | property | `React.ReactNode` | no |  |
| leadingAccessoryWidth | property | `number \| undefined` | no | Reserves a fixed-width leading slot, even while no leading accessory is rendered. |
| lineBreakModeIOS | property | `"wordWrapping" \| "char" \| "clip" \| "head" \| "middle" \| "tail" \| undefined` | no |  |
| lineBreakStrategyIOS | property | `"none" \| "standard" \| "hangul-word" \| "push-out" \| undefined` | no |  |
| maxFontSizeMultiplier | property | `number \| undefined` | no |  |
| maxLength | property | `number \| undefined` | no |  |
| multiline | property | `boolean \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| numberOfLines | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((e: TextInputBlurEvent) => unknown) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onChange | property | `((e: TextInputChangeEvent) => unknown) \| undefined` | no |  |
| onChangeText | property | `((text: string) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onContentSizeChange | property | `((e: TextInputContentSizeChangeEvent) => unknown) \| undefined` | no |  |
| onEndEditing | property | `((e: TextInputEndEditingEvent) => unknown) \| undefined` | no |  |
| onFocus | property | `((e: TextInputFocusEvent) => unknown) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyPress | property | `((e: TextInputKeyPressEvent) => unknown) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPress | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onPressIn | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onPressOut | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onScroll | property | `((e: ScrollEvent) => unknown) \| undefined` | no |  |
| onSelectionChange | property | `((e: TextInputSelectionChangeEvent) => unknown) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onSubmitEditing | property | `((e: TextInputSubmitEditingEvent) => unknown) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| passwordRules | property | `string \| undefined` | no |  |
| placeholder | property | `string \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| rejectResponderTermination | property | `boolean \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| returnKeyLabel | property | `string \| undefined` | no |  |
| returnKeyType | property | `ReturnKeyTypeOptions \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| rows | property | `number \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| scrollEnabled | property | `boolean \| undefined` | no |  |
| secureTextEntry | property | `boolean \| undefined` | no |  |
| selection | property | `Readonly<{ start: number; end?: number \| undefined; }> \| undefined` | no |  |
| selectionColor | property | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| selectionHandleColor | property | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| selectTextOnFocus | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| showSoftInputOnFocus | property | `boolean \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| smartInsertDelete | property | `boolean \| undefined` | no |  |
| spellCheck | property | `boolean \| undefined` | no |  |
| style | property | `StyleProp<TextStyle> \| undefined` | no |  |
| submitBehavior | property | `SubmitBehavior \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| textAlign | property | `"left" \| "right" \| "center" \| "end" \| "start" \| undefined` | no |  |
| textAlignVertical | property | `"auto" \| "bottom" \| "top" \| "center" \| undefined` | no |  |
| textBreakStrategy | property | `"simple" \| "highQuality" \| "balanced" \| undefined` | no |  |
| textContentType | property | `TextContentType \| undefined` | no |  |
| trailingAccessory | property | `React.ReactNode` | no |  |
| trailingAccessoryWidth | property | `number \| undefined` | no | Reserves a fixed-width trailing slot, even while no trailing accessory is rendered. |
| underlineColorAndroid | property | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| value | property | `string \| undefined` | no |  |

## TextProps

Kind: `type`
Module: `src/types/typography.ts`
Source: `src/types/typography.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `"auto" \| "justify" \| "left" \| "right" \| "center" \| "end" \| "start" \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| emphasis | property | `"default" \| "subtle" \| "muted" \| "inverse" \| undefined` | no |  |
| i18nKey | property | `string \| undefined` | no |  |
| italic | property | `boolean \| undefined` | no |  |
| numberOfLines | property | `number \| undefined` | no |  |
| style | property | `TextStyle \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| variant | property | `TextVariant \| undefined` | no |  |
| weight | property | `TextWeight \| undefined` | no |  |

## ThemeMode

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:257:1`

## ThemeProvider

Kind: `function`
Module: `src/features/theme/adapters/inbound/ThemeProvider.tsx`
Source: `src/features/theme/adapters/inbound/ThemeProvider.tsx:15:1`

Install the app-level Surface theme together with global responsive and overlay runtime.

### Signatures

- `({
  children,
  initialConfig,
  initialMode = 'light',
}: ThemeProviderProps) => import("react").JSX.Element`
  - {
  children,
  initialConfig,
  initialMode = 'light',
}: `ThemeProviderProps`
  - returns: `import("react").JSX.Element`

## ThemeProviderProps

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:267:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `ReactNode` | yes |  |
| initialConfig | property | `Partial<ContractsThemeConfig> \| undefined` | no |  |
| initialMode | property | `ThemeMode \| undefined` | no |  |

## ThemeRoleSwatches

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:141:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| action | property | `ColorSwatch` | yes |  |
| brand | property | `ColorSwatch` | yes |  |
| danger | property | `ColorSwatch` | yes |  |
| info | property | `ColorSwatch` | yes |  |
| neutral | property | `ColorSwatch` | yes |  |
| primary | property | `ColorSwatch` | yes |  |
| quaternary | property | `ColorSwatch` | yes |  |
| secondary | property | `ColorSwatch` | yes |  |
| success | property | `ColorSwatch` | yes |  |
| tertiary | property | `ColorSwatch` | yes |  |
| warning | property | `ColorSwatch` | yes |  |

## ThemeRuntime

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:259:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ThemeMode` | yes |  |
| setMode | property | `(mode: ThemeMode) => void` | yes |  |
| setThemeConfig | property | `(config: Partial<ContractsThemeConfig>) => void` | yes |  |
| theme | property | `SurfaceTheme` | yes |  |

## ThemeScope

Kind: `function`
Module: `src/features/theme/adapters/inbound/ThemeScope.tsx`
Source: `src/features/theme/adapters/inbound/ThemeScope.tsx:12:1`

Apply nested theme, mode, or inherited surface-polarity overrides without remounting providers.

### Signatures

- `({ children, themeConfig, mode, inverted }: ThemeScopeProps) => import("react").JSX.Element`
  - { children, themeConfig, mode, inverted }: `ThemeScopeProps`
  - returns: `import("react").JSX.Element`

## ThemeScopeProps

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:273:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `ReactNode` | yes |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ThemeMode \| undefined` | no |  |
| themeConfig | property | `Partial<ContractsThemeConfig> \| undefined` | no |  |

## ThemeSemantics

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:93:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accent | property | `RoleSemantics` | yes |  |
| action | property | `ActionSemantics` | yes |  |
| border | property | `BorderSemantics` | yes |  |
| brand | property | `RoleSemantics` | yes |  |
| content | property | `ContentSemantics` | yes |  |
| danger | property | `RoleSemantics` | yes |  |
| error | property | `RoleSemantics` | yes |  |
| highlight | property | `RoleSemantics` | yes |  |
| info | property | `RoleSemantics` | yes |  |
| neutral | property | `NeutralSemantics` | yes |  |
| secondary | property | `RoleSemantics` | yes |  |
| selection | property | `SelectionSemantics` | yes |  |
| success | property | `RoleSemantics` | yes |  |
| surface | property | `SurfaceSemantics` | yes |  |
| warning | property | `RoleSemantics` | yes |  |

## ThemeTokens

Kind: `type`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:155:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorDiagnostics | property | `SurfaceColorDiagnostics` | yes |  |
| colors | property | `{ [key: string]: string; accent: string; background: string; border: string; error: string; highlight: string; info: string; primary: string; quaternary: string; secondary: string; success: string; surface: string; tertiary: string; text: string; textSecondary: string; warning: string; }` | yes |  |
| colorSwatches | property | `Readonly<Record<string, ColorSwatch>>` | yes |  |
| radii | property | `{ [key: string]: number; full: number; l: number; m: number; none: 0; s: number; }` | yes |  |
| roleSwatches | property | `ThemeRoleSwatches` | yes |  |
| semantics | property | `ThemeSemantics` | yes |  |
| shadows | property | `{ [key: string]: number; hard: number; medium: number; soft: number; }` | yes |  |
| spacing | property | `{ [key: string]: number; l: number; m: number; none: 0; s: number; sm: number; xl: number; xs: number; xxl: number; xxs: number; }` | yes |  |
| swatches | property | `GeneratedThemeSwatches` | yes |  |
| typography | property | `{ fonts: { italic: Record<FontWeight, string \| undefined>; normal: Record<FontWeight, string \| undefined>; }; headings: Record<1 \| 2 \| 3 \| 4 \| 5 \| 6, { lineHeight: number; size: number; weight: "bold" \| "medium" \| "regular" \| "semiBold"; }>; sizes: { "3xl": number; h1: number; h2: number; h3: number; h4: number; h5: number; h6: number; l: number; m: number; s: number; xl: number; xs: number; xxl: number; [key: string]: number; }; weights: { black: FontWeight; bold: FontWeight; extraBold: FontWeight; extraLight: FontWeight; light: FontWeight; medium: FontWeight; regular: FontWeight; semiBold: FontWeight; thin: FontWeight; }; }` | yes |  |

## Toast

Kind: `function`
Module: `src/features/toast/adapters/inbound/Toast.tsx`
Source: `src/features/toast/adapters/inbound/Toast.tsx:14:1`

Renders one transient toast notification.

### Signatures

- `({
  title,
  description,
  status = 'default',
  onDismiss,
  interactionPolicy = 'enabled',
  testID,
}: ToastProps) => React.JSX.Element`
  - {
  title,
  description,
  status = 'default',
  onDismiss,
  interactionPolicy = 'enabled',
  testID,
}: `ToastProps`
  - returns: `React.JSX.Element`

## ToastController

Kind: `type`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dismissToast | property | `(id: string) => void` | yes |  |
| showToast | property | `(options: ToastOptions) => string` | yes |  |

## ToastOptions

Kind: `type`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| duration | property | `number \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| status | property | `ToastStatus \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## ToastProps

Kind: `type`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |
| status | property | `ToastStatus \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## ToastProvider

Kind: `function`
Module: `src/features/toast/adapters/inbound/ToastProvider.tsx`
Source: `src/features/toast/adapters/inbound/ToastProvider.tsx:14:1`

Provides the toast runtime context and renders its shared portal host.

### Signatures

- `({ children, defaultDuration = 4000 }: ToastProviderProps) => React.JSX.Element`
  - { children, defaultDuration = 4000 }: `ToastProviderProps`
  - returns: `React.JSX.Element`

## ToastProviderProps

Kind: `type`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| defaultDuration | property | `number \| undefined` | no |  |

## ToastStatus

Kind: `unknown`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:6:1`

## Tooltip

Kind: `function`
Module: `src/features/tooltip/adapters/inbound/Tooltip.tsx`
Source: `src/features/tooltip/adapters/inbound/Tooltip.tsx:12:1`

Presents delayed hover/focus help through the shared Popover foundation.

### Signatures

- `({
  children,
  content,
  delay = 150,
  interactionPolicy = 'enabled',
  placement = 'top',
  testID,
}: TooltipProps) => React.JSX.Element`
  - {
  children,
  content,
  delay = 150,
  interactionPolicy = 'enabled',
  placement = 'top',
  testID,
}: `TooltipProps`
  - returns: `React.JSX.Element`

## TooltipProps

Kind: `type`
Module: `src/types/tooltip.ts`
Source: `src/types/tooltip.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| content | property | `React.ReactNode` | no |  |
| delay | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| placement | property | `"bottom" \| "top" \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## useBreakpoint

Kind: `function`
Module: `src/core/responsive/useBreakpoint.ts`
Source: `src/core/responsive/useBreakpoint.ts:6:1`

Returns the hydration-stable responsive breakpoint without requiring a provider.

### Signatures

- `() => "base" | "lg" | "md" | "sm" | "xl"`
  - returns: `"base" | "lg" | "md" | "sm" | "xl"`

## useContainerBreakpoint

Kind: `function`
Module: `src/core/responsive/useContainerBreakpoint.ts`
Source: `src/core/responsive/useContainerBreakpoint.ts:12:1`

Resolves the breakpoint from the measured width of the element receiving `onLayout`, minus
`inset`. Until it is measured the hydration-stable window breakpoint applies.

### Signatures

- `(inset?: number) => ContainerBreakpoint`
  - inset: `number` (optional)
  - returns: `ContainerBreakpoint`

## useInteractionTarget

Kind: `function`
Module: `src/core/interaction/useInteractionTarget.ts`
Source: `src/core/interaction/useInteractionTarget.ts:13:1`

Returns the effective interaction target for the available pointers. Native, server and first
hydration renders report an unknown modality.

### Signatures

- `() => InteractionTarget`
  - returns: `InteractionTarget`

## useResponsiveRuntime

Kind: `function`
Module: `src/core/responsive/ResponsiveProvider.tsx`
Source: `src/core/responsive/ResponsiveProvider.tsx:22:1`

### Signatures

- `() => ResponsiveRuntime`
  - returns: `ResponsiveRuntime`

## useTheme

Kind: `function`
Module: `src/features/theme/adapters/inbound/useTheme.ts`
Source: `src/features/theme/adapters/inbound/useTheme.ts:8:1`

Read the active Surface theme runtime.

### Signatures

- `() => ThemeRuntime`
  - returns: `ThemeRuntime`

## useToast

Kind: `function`
Module: `src/features/toast/adapters/inbound/useToast.ts`
Source: `src/features/toast/adapters/inbound/useToast.ts:7:1`

Returns the toast controller installed by ToastProvider.

### Signatures

- `() => ToastController`
  - returns: `ToastController`

## View

Kind: `function`
Module: `src/features/layout/adapters/inbound/View.tsx`
Source: `src/features/layout/adapters/inbound/View.tsx:17:1`

Renders the token-aware responsive Surface adapter for React Native View.

### Signatures

- `(props: ViewProps) => React.JSX.Element`
  - props: `ViewProps`
  - returns: `React.JSX.Element`

## ViewProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:79:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"auto" \| "baseline" \| "center" \| "flex-end" \| "flex-start" \| "stretch" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onLayout | property | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |
