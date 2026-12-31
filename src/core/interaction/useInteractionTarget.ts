import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { resolveInteractionTarget } from '../../internal/resolvers/resolveInteractionTarget.js';
import type { InputModality, InteractionTarget } from '../../types/geometry.js';

const POINTER_QUERIES = ['(any-pointer: coarse)', '(any-pointer: fine)'] as const;

/***
 * Returns the effective interaction target for the available pointers. Native, server and first
 * hydration renders report an unknown modality.
 */
export function useInteractionTarget(): InteractionTarget {
  const modality = useSyncExternalStore(subscribeToPointers, readModality, readServerModality);
  return resolveInteractionTarget(modality);
}

/*** Subscribes to pointer capability changes in browsers. */
function subscribeToPointers(onStoreChange: () => void): () => void {
  const queries = POINTER_QUERIES.flatMap((query) => matchPointer(query) ?? []);
  queries.forEach((list) => list.addEventListener('change', onStoreChange));
  return () => queries.forEach((list) => list.removeEventListener('change', onStoreChange));
}

/*** Matches one pointer media query when the platform can answer it. */
function matchPointer(query: string): MediaQueryList | null {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  return typeof window.matchMedia === 'function' ? window.matchMedia(query) : null;
}

/*** Classifies the pointers the browser reports. */
function readModality(): InputModality {
  const [coarse, fine] = POINTER_QUERIES.map((query) => matchPointer(query)?.matches ?? false);
  if (coarse) return fine ? 'mixed' : 'coarse';
  return fine ? 'fine' : 'unknown';
}

/*** Supplies the deterministic modality used by SSR and first hydration. */
function readServerModality(): InputModality {
  return 'unknown';
}
