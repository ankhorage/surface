import React from 'react';
import { View as ReactNativeView, type ViewStyle } from 'react-native';

import { resolveResponsive } from '../../../../core/responsive/resolve.js';
import { useContainerBreakpoint } from '../../../../core/responsive/useContainerBreakpoint.js';
import type { GridProps } from '../../../../types/layout.js';
import { resolveSpacing } from '../../../../utils/resolveSpacing.js';
import { useTheme } from '../../../theme/runtime.js';

import { View } from './View.js';

/*** Lays out children in a wrapping grid that responds to its own available width. */
export function Grid({
  children,
  cols,
  gap = 0,
  rowGap,
  colGap,
  minItemWidth,
  ...props
}: GridProps) {
  const { theme } = useTheme();
  // The negative margins widen the measured box by one column gap.
  const [inset, setInset] = React.useState(0);
  const { breakpoint, onLayout } = useContainerBreakpoint(inset);
  const activeCols = Math.max(1, Math.floor(resolveResponsive(cols, breakpoint) ?? 1));
  const defaultGap = resolveResponsive(gap, breakpoint) ?? 0;
  const rowSpacing = Number(
    resolveSpacing(theme, resolveResponsive(rowGap, breakpoint) ?? defaultGap) ?? 0,
  );
  const colSpacing = Number(
    resolveSpacing(theme, resolveResponsive(colGap, breakpoint) ?? defaultGap) ?? 0,
  );
  if (inset !== colSpacing) setInset(colSpacing);
  const activeMinItemWidth = resolveResponsive(minItemWidth, breakpoint);
  const basisPercent: `${number}%` = `${100 / activeCols}%`;

  return (
    <View
      {...props}
      style={[resolveGridStyle(rowSpacing, colSpacing), props.style]}
      onLayout={(event) => {
        onLayout(event);
        props.onLayout?.(event);
      }}
    >
      {React.Children.toArray(children).map((node, index) => (
        <ReactNativeView
          key={React.isValidElement(node) && node.key !== null ? String(node.key) : String(index)}
          style={resolveGridItemStyle(activeMinItemWidth, basisPercent, rowSpacing, colSpacing)}
        >
          {node}
        </ReactNativeView>
      ))}
    </View>
  );
}

/*** Resolves the wrapping Grid container style. */
function resolveGridStyle(rowSpacing: number, colSpacing: number): ViewStyle {
  return {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: -colSpacing / 2,
    marginRight: -colSpacing / 2,
    marginBottom: -rowSpacing / 2,
    marginTop: -rowSpacing / 2,
  };
}

/*** Resolves a fixed-column or minimum-width grid item style. */
function resolveGridItemStyle(
  minItemWidth: number | undefined,
  basisPercent: `${number}%`,
  rowSpacing: number,
  colSpacing: number,
): ViewStyle {
  const sizing: ViewStyle =
    minItemWidth === undefined
      ? { width: basisPercent, flexBasis: basisPercent }
      : // The basis includes the item's gap padding; the cap keeps narrow containers from overflowing.
        { flexBasis: minItemWidth + colSpacing, flexGrow: 1, maxWidth: '100%' };
  return {
    ...sizing,
    paddingBottom: rowSpacing / 2,
    paddingLeft: colSpacing / 2,
    paddingRight: colSpacing / 2,
    paddingTop: rowSpacing / 2,
  };
}
