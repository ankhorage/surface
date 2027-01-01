interface EscapeLayer {
  readonly onEscape: (() => void) | undefined;
}

// One document-wide stack: overlays, sheets and modals render into separate portals and bundles.
const layers: EscapeLayer[] = [];
const claimed = { release: false };

/***
 * Puts a dismissable layer above the open ones and returns its removal. Only the topmost layer
 * reacts to Escape. A layer without `onEscape` leaves the key to its host, such as a React Native
 * Web `Modal`, and still shields every layer beneath it.
 */
export function pushEscapeLayer(onEscape: (() => void) | undefined): () => void {
  if (typeof document === 'undefined') return () => undefined;

  const layer: EscapeLayer = { onEscape };
  layers.push(layer);
  // Capture runs before focused controls and before the Modal's own `keyup` listener.
  document.addEventListener('keydown', handleKeyDown, true);
  document.addEventListener('keyup', handleKeyUp, true);

  return () => {
    const index = layers.indexOf(layer);
    if (index >= 0) layers.splice(index, 1);
  };
}

/*** Lets the topmost layer consume one Escape press. */
function handleKeyDown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') return;

  const onEscape = layers.at(-1)?.onEscape;
  claimed.release = onEscape !== undefined;
  if (onEscape === undefined) return;

  event.preventDefault();
  event.stopPropagation();
  if (!event.repeat) onEscape();
}

/*** Keeps the release of a consumed Escape press away from hosts that close on `keyup`. */
function handleKeyUp(event: KeyboardEvent): void {
  if (event.key !== 'Escape' || !claimed.release) return;

  claimed.release = false;
  event.stopPropagation();
}
