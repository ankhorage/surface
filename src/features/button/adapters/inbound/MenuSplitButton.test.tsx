import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { GestureResponderEvent } from 'react-native';
import * as ReactNativeWeb from 'react-native-web';

import type { MenuButtonProps } from '../../../../menu-button.js';
import type { SplitButtonProps } from '../../../../split-button.js';
import type { ButtonBaseProps, ButtonProps } from '../../../../types/button.js';
import type { ViewProps } from '../../../../types/layout.js';
import type { PopoverMenuProps } from '../../../../types/popoverMenu.js';

await mock.module('react-native', () => ReactNativeWeb);
await mock.module(
  '../../../icon/adapters/inbound/Icon.js',
  () => import('../../../icon/adapters/inbound/Icon.web.js'),
);

const { MenuButton } = await import('../../../../menu-button.js');
const { SplitButton } = await import('../../../../split-button.js');
const { ThemeProvider } = await import('../../../theme/runtime.js');

const menuAction = { id: 'other', title: 'Other action' };

/*** Renders a public control with the same web adapter used by the Button tests. */
function render(node: React.ReactNode) {
  return renderToStaticMarkup(<ThemeProvider>{node}</ThemeProvider>);
}

/*** Extracts the menu trigger supplied to the canonical PopoverMenu boundary. */
function menuTrigger(element: React.ReactNode, toggle: () => void, close: () => void) {
  if (!React.isValidElement<PopoverMenuProps>(element)) throw new Error('Missing shared menu');
  expect(element.props.actions).toEqual([menuAction]);
  return element.props.trigger({ open: false, toggle, close });
}

test('MenuButton delegates to a single menu trigger and exposes its expanded state', () => {
  const toggle = mock();
  const props: MenuButtonProps = { actions: [menuAction], children: 'Choose' };
  const trigger = menuTrigger(MenuButton(props), toggle, mock());
  if (!React.isValidElement<ButtonProps>(trigger)) throw new Error('Missing menu trigger');
  expect(trigger.props.accessibilityState?.expanded).toBe(false);
  expect(trigger.props.onPress).toBe(toggle);
  expect(render(<MenuButton actions={[menuAction]}>Choose</MenuButton>)).toContain(
    'aria-expanded="false"',
  );
});

test('SplitButton supplies separate primary and menu actions to the canonical menu', () => {
  const toggle = mock();
  const primary = mock();
  const close = mock();
  const props: SplitButtonProps = {
    actions: [menuAction],
    children: 'Create',
    menuAccessibilityLabel: 'More actions',
    onPress: primary,
  };
  const trigger = menuTrigger(SplitButton(props), toggle, close);
  if (!React.isValidElement<ViewProps>(trigger)) throw new Error('Missing joined control');
  const [first, second] = React.Children.toArray(trigger.props.children);
  if (
    !React.isValidElement<ButtonBaseProps>(first) ||
    !React.isValidElement<ButtonBaseProps>(second)
  )
    throw new Error('Missing split actions');

  const event = {} as GestureResponderEvent;
  first.props.onPress?.(event);
  expect(primary).toHaveBeenCalledWith(event);
  expect(close).toHaveBeenCalledTimes(1);
  expect(toggle).not.toHaveBeenCalled();
  second.props.onPress?.(event);
  expect(toggle).toHaveBeenCalledTimes(1);
  expect(primary).toHaveBeenCalledTimes(1);
});

test('SplitButton uses two accessible actions, joined geometry, and one shared border', () => {
  const html = render(
    <SplitButton actions={[menuAction]} menuAccessibilityLabel="More actions" onPress={mock()}>
      Create
    </SplitButton>,
  );
  expect(html.match(/role="button"/gu)?.length).toBe(2);
  expect(html).toContain('aria-label="More actions"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).toContain('border-right-width:0px');
  expect(html).toContain('border-top-right-radius:0px');
  expect(html).toContain('border-top-left-radius:0px');
});

test('loading or disabled SplitButton disables both independent actions', () => {
  for (const state of [{ loading: true }, { disabled: true }]) {
    const html = render(
      <SplitButton
        {...state}
        actions={[menuAction]}
        menuAccessibilityLabel="More actions"
        onPress={mock()}
      >
        Create
      </SplitButton>,
    );
    expect(html.match(/aria-disabled="true"/gu)?.length).toBe(2);
  }
});

test('loading or disabled MenuButton disables its menu trigger', () => {
  for (const state of [{ loading: true }, { disabled: true }]) {
    expect(
      render(
        <MenuButton {...state} actions={[menuAction]}>
          Choose
        </MenuButton>,
      ),
    ).toContain('aria-disabled="true"');
  }
});
