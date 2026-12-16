import { expect, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';

import { BrowserPopover } from './BrowserPopover';

test('BrowserPopover opens, uses browser placement, and closes on outside press', async () => {
  const { browserWindow, container, root } = await renderBrowserPopover();
  try {
    const button = container.querySelector('button');
    if (button === null) throw new Error('BrowserPopover anchor did not render.');
    await act(async () => {
      button.click();
      await Promise.resolve();
    });

    const content = browserWindow.document.querySelector(
      '[data-testid="popover-content"]',
    ) as HTMLElement | null;
    expect(content?.textContent).toBe('Content');
    expect(content?.style.position).toBe('fixed');
    expect(Number.parseInt(content?.style.left ?? '', 10)).toBeGreaterThanOrEqual(8);
    expect(Number.parseInt(content?.style.top ?? '', 10)).toBeGreaterThanOrEqual(8);
    expect(content?.style.overflowY).toBe('auto');

    await act(async () => {
      browserWindow.document.body.dispatchEvent(
        new browserWindow.PointerEvent('pointerdown', { bubbles: true }),
      );
      await Promise.resolve();
    });
    expect(browserWindow.document.querySelector('[data-testid="popover-content"]')).toBeNull();
    act(() => root.unmount());
  } finally {
    resetBrowserGlobals(browserWindow);
  }
});

test('BrowserPopover closes on Escape and removes browser listeners after unmount', async () => {
  const { browserWindow, container, root } = await renderBrowserPopover();
  try {
    const button = container.querySelector('button');
    if (button === null) throw new Error('BrowserPopover anchor did not render.');
    await act(async () => {
      button.click();
      await Promise.resolve();
    });

    await act(async () => {
      browserWindow.document.dispatchEvent(
        new browserWindow.KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }),
      );
      await Promise.resolve();
    });
    expect(browserWindow.document.querySelector('[data-testid="popover-content"]')).toBeNull();

    act(() => root.unmount());
    browserWindow.dispatchEvent(new browserWindow.Event('resize'));
    browserWindow.document.body.dispatchEvent(
      new browserWindow.PointerEvent('pointerdown', { bubbles: true }),
    );
    expect(browserWindow.document.querySelector('[data-testid="popover-content"]')).toBeNull();
  } finally {
    resetBrowserGlobals(browserWindow);
  }
});

test('nested BrowserPopovers retain their parent until the parent closes', async () => {
  const { browserWindow, container, root } = await renderNestedBrowserPopovers();
  try {
    await clickButton(container.querySelector('button'), 'Open outer');
    await clickButton(
      browserWindow.document.querySelector('[data-testid="outer-content"] button'),
      'Open inner',
    );

    const outerContent = browserWindow.document.querySelector('[data-testid="outer-content"]');
    const innerContent = browserWindow.document.querySelector('[data-testid="inner-content"]');
    if (innerContent === null) throw new Error('Nested BrowserPopover content did not render.');
    expect(outerContent).not.toBeNull();
    expect(innerContent.getAttribute('data-surface-overlay-parent-id')).toContain('surface-portal');

    await act(async () => {
      innerContent.dispatchEvent(new browserWindow.PointerEvent('pointerdown', { bubbles: true }));
      await Promise.resolve();
    });
    expect(browserWindow.document.querySelector('[data-testid="outer-content"]')).not.toBeNull();
    expect(browserWindow.document.querySelector('[data-testid="inner-content"]')).not.toBeNull();

    await act(async () => {
      browserWindow.document.dispatchEvent(
        new browserWindow.KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }),
      );
      await Promise.resolve();
    });
    expect(browserWindow.document.querySelector('[data-testid="outer-content"]')).not.toBeNull();
    expect(browserWindow.document.querySelector('[data-testid="inner-content"]')).toBeNull();

    await clickButton(container.querySelector('button'), 'Open outer');
    expect(browserWindow.document.querySelector('[data-testid="outer-content"]')).toBeNull();
    expect(browserWindow.document.querySelector('[data-testid="inner-content"]')).toBeNull();
    act(() => root.unmount());
  } finally {
    resetBrowserGlobals(browserWindow);
  }
});

/*** Mount the browser-only Popover in a DOM isolated from the Bun test process. */
async function renderBrowserPopover() {
  const browserWindow = new Window();
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    document: browserWindow.document,
    Node: browserWindow.Node,
    PointerEvent: browserWindow.PointerEvent,
    window: browserWindow,
  });
  try {
    const container = browserWindow.document.createElement('div');
    browserWindow.document.body.append(container);
    const { createRoot } = await import('react-dom/client');
    const root = createRoot(container as unknown as Element);

    act(() => {
      root.render(
        <BrowserPopover
          closeOnOutsidePress
          anchor={({ toggle }) => <button onClick={toggle}>Open</button>}
          placement="top-end"
          testID="popover"
        >
          <span>Content</span>
        </BrowserPopover>,
      );
    });
    return { browserWindow, container, root };
  } catch (error) {
    resetBrowserGlobals(browserWindow);
    throw error;
  }
}

/*** Mount nested browser-only Popovers through the canonical document overlay provider. */
async function renderNestedBrowserPopovers() {
  const browserWindow = new Window();
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    document: browserWindow.document,
    Element: browserWindow.Element,
    Node: browserWindow.Node,
    PointerEvent: browserWindow.PointerEvent,
    window: browserWindow,
  });
  try {
    const container = browserWindow.document.createElement('div');
    browserWindow.document.body.append(container);
    const { createRoot } = await import('react-dom/client');
    const { OverlayProvider } = await import('../../../../../internal/overlay/OverlayProvider.web');
    const root = createRoot(container as unknown as Element);

    act(() => {
      root.render(
        <OverlayProvider>
          <BrowserPopover
            closeOnOutsidePress
            anchor={({ toggle }) => <button onClick={toggle}>Open outer</button>}
            testID="outer"
          >
            <BrowserPopover
              closeOnOutsidePress
              anchor={({ toggle }) => <button onClick={toggle}>Open inner</button>}
              testID="inner"
            >
              <span>Inner content</span>
            </BrowserPopover>
          </BrowserPopover>
        </OverlayProvider>,
      );
    });
    return { browserWindow, container, root };
  } catch (error) {
    resetBrowserGlobals(browserWindow);
    throw error;
  }
}

/*** Clicks a named button and allows React to flush the resulting overlay update. */
async function clickButton(button: unknown, name: string): Promise<void> {
  if (!isButton(button) || button.textContent !== name)
    throw new Error(`Button ${name} did not render.`);
  await act(async () => {
    button.click();
    await Promise.resolve();
  });
}

/*** Narrows a button from the isolated happy-dom document without mixing its DOM types. */
function isButton(value: unknown): value is { textContent: null | string; click: () => void } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'click' in value &&
    typeof value.click === 'function' &&
    'textContent' in value &&
    typeof value.textContent === 'string'
  );
}

/*** Remove the temporary DOM globals so other tests retain their own environment. */
function resetBrowserGlobals(browserWindow: Window): void {
  browserWindow.close();
  Reflect.deleteProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
  Reflect.deleteProperty(globalThis, 'Element');
  Reflect.deleteProperty(globalThis, 'Node');
  Reflect.deleteProperty(globalThis, 'PointerEvent');
  Reflect.deleteProperty(globalThis, 'document');
  Reflect.deleteProperty(globalThis, 'window');
}
