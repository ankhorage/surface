import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import type { BottomSheetController, BottomSheetPresentOptions } from '../../types/bottomSheet.js';

import { BottomSheetContent } from './BottomSheetContent.web.js';
import { BottomSheetContext } from './BottomSheetContext.js';
import { resolveInitialIndex, resolveSheetSize } from './bottomSheetSizing.web.js';
import { BottomSheetSurface } from './BottomSheetSurface.web.js';

/*** Installs the shared bottom-sheet controller with a React Native Web modal host. */
export function BottomSheetProvider({ children }: { children: React.ReactNode }) {
  const activeRequestRef = React.useRef<BottomSheetPresentOptions | null>(null);
  const [activeRequest, setActiveRequest] = React.useState<BottomSheetPresentOptions | null>(null);

  const dismiss = React.useCallback(() => {
    const request = activeRequestRef.current;
    if (request === null) return;

    activeRequestRef.current = null;
    setActiveRequest(null);
    request.onDismiss?.();
  }, []);

  const present = React.useCallback((options: BottomSheetPresentOptions) => {
    activeRequestRef.current = options;
    setActiveRequest(options);
  }, []);

  const controller = React.useMemo<BottomSheetController>(
    () => ({ dismiss, present }),
    [dismiss, present],
  );

  React.useEffect(() => {
    if (activeRequest === null) return;
    activeRequest.onIndexChange?.(resolveInitialIndex(activeRequest));
  }, [activeRequest]);

  return (
    <BottomSheetContext value={controller}>
      {children}
      <BottomSheetWebHost activeRequest={activeRequest} dismiss={dismiss} />
    </BottomSheetContext>
  );
}

interface BottomSheetWebHostProps {
  readonly activeRequest: BottomSheetPresentOptions | null;
  readonly dismiss: () => void;
}

/*** Presents the active request as a bottom-aligned browser modal. */
function BottomSheetWebHost({ activeRequest, dismiss }: BottomSheetWebHostProps) {
  if (activeRequest === null) return null;

  return (
    <Modal transparent visible animationType="slide" onRequestClose={dismiss}>
      <View style={styles.overlay}>
        <Pressable
          accessibilityLabel="Close bottom sheet"
          disabled={activeRequest.dismissOnBackdropPress === false}
          style={styles.backdrop}
          onPress={activeRequest.dismissOnBackdropPress === false ? undefined : dismiss}
        />
        <BottomSheetSurface style={resolveSheetSize(activeRequest)}>
          <BottomSheetContent mode={activeRequest.contentMode}>
            {activeRequest.content}
          </BottomSheetContent>
        </BottomSheetSurface>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.32)',
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
});
