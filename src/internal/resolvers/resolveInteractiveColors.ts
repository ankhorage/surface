import type { ButtonVariant } from '../../types/buttonVariant.js';
import type { InteractionState } from '../../types/interaction.js';
import type { SurfaceColorValue } from '../../types/surfaceColor.js';
import type { SurfaceTheme } from '../../types/theme.js';

import type { FieldState } from './resolveFieldState.js';
import { resolveSurfaceColor } from './resolveSurfaceColor.js';

export interface ResolvedInteractiveColors {
  backgroundColor: string;
  borderColor: string;
  contentColor: string;
  opacity?: number;
}

/*** Resolve the background, border and content colors of a button for a role, variant and state. */
export function resolveButtonColors(
  theme: SurfaceTheme,
  {
    variant,
    color,
    state,
  }: {
    color: SurfaceColorValue;
    state: InteractionState;
    variant: ButtonVariant;
  },
): ResolvedInteractiveColors {
  if (state.disabled) {
    return {
      backgroundColor: theme.semantics.surface.disabled,
      borderColor: theme.semantics.border.subtle,
      contentColor: theme.semantics.content.disabled,
    };
  }

  const semanticTone = resolveSurfaceColor(theme, color);

  switch (variant) {
    case 'outline':
      return {
        backgroundColor: state.pressed
          ? semanticTone.softActive
          : state.hovered
            ? semanticTone.softHover
            : 'transparent',
        borderColor: semanticTone.outline,
        contentColor: resolveTransparentContentColor(semanticTone, state),
      };
    case 'ghost':
      return {
        backgroundColor: state.pressed
          ? semanticTone.softActive
          : state.hovered
            ? semanticTone.softHover
            : 'transparent',
        borderColor: 'transparent',
        contentColor: resolveTransparentContentColor(semanticTone, state),
      };
    case 'soft':
      return {
        backgroundColor: state.pressed
          ? semanticTone.softActive
          : state.hovered
            ? semanticTone.softHover
            : semanticTone.softBg,
        borderColor: 'transparent',
        contentColor: state.pressed
          ? semanticTone.onSoftActiveText
          : state.hovered
            ? semanticTone.onSoftHoverText
            : semanticTone.onSoftText,
      };
    case 'solid':
    default:
      return resolveSolidButtonColors(semanticTone, state);
  }
}

/*** Resolves a filled control and its contrasting role border for the interaction state. */
function resolveSolidButtonColors(
  semanticTone: ReturnType<typeof resolveSurfaceColor>,
  state: InteractionState,
): ResolvedInteractiveColors {
  return {
    backgroundColor: state.pressed
      ? semanticTone.strong
      : state.hovered
        ? semanticTone.hover
        : semanticTone.base,
    borderColor: state.pressed ? semanticTone.base : semanticTone.strong,
    contentColor: state.pressed
      ? semanticTone.onStrongText
      : state.hovered
        ? semanticTone.onHoverText
        : semanticTone.onSolidText,
  };
}

/*** Pair hovered and pressed transparent controls with their own soft fill. */
function resolveTransparentContentColor(
  role: ReturnType<typeof resolveSurfaceColor>,
  state: InteractionState,
): string {
  if (state.pressed) return role.onSoftActiveText;
  if (state.hovered) return role.onSoftHoverText;
  return role.onSurfaceText;
}

export function resolveInputColors(
  theme: SurfaceTheme,
  fieldState: FieldState,
): ResolvedInteractiveColors & { placeholderColor: string } {
  if (fieldState.disabled) {
    return {
      backgroundColor: theme.semantics.surface.disabled,
      borderColor: theme.semantics.border.subtle,
      contentColor: theme.semantics.content.disabled,
      placeholderColor: theme.semantics.content.disabled,
    };
  }

  if (fieldState.invalid) {
    return {
      backgroundColor: fieldState.readOnly
        ? theme.semantics.surface.subtle
        : theme.semantics.surface.default,
      borderColor: fieldState.focused ? theme.semantics.error.base : theme.semantics.error.outline,
      contentColor: theme.semantics.content.default,
      placeholderColor: theme.semantics.content.muted,
    };
  }

  if (fieldState.focused) {
    return {
      backgroundColor: theme.semantics.surface.default,
      borderColor: theme.semantics.border.focus,
      contentColor: theme.semantics.content.default,
      placeholderColor: theme.semantics.content.muted,
    };
  }

  if (fieldState.readOnly) {
    return {
      backgroundColor: theme.semantics.surface.subtle,
      borderColor: theme.semantics.border.default,
      contentColor: theme.semantics.content.default,
      placeholderColor: theme.semantics.content.muted,
    };
  }

  return {
    backgroundColor: theme.semantics.surface.default,
    borderColor: theme.semantics.border.default,
    contentColor: theme.semantics.content.default,
    placeholderColor: theme.semantics.content.muted,
  };
}
