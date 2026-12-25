"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { lockDocumentScroll } from "./scroll-lock";

export function useModalDialog(
  open: boolean,
  dialogRef: RefObject<HTMLDialogElement | null>,
  {
    initialFocusRef,
    returnFocusRef,
  }: {
    initialFocusRef?: RefObject<HTMLElement | null>;
    returnFocusRef?: RefObject<HTMLElement | null>;
  } = {}
) {
  const release = useRef<(() => void) | null>(null);

  // Before paint: a dialog that is on screen but not yet modal lets the reader's
  // next key press through to the page behind it.
  useLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = returnFocusRef?.current ?? document.activeElement;
    const unlock = lockDocumentScroll(document);
    dialog.showModal();
    initialFocusRef?.current?.focus({ preventScroll: true });
    release.current = () => {
      dialog.close();
      unlock();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open, dialogRef, initialFocusRef, returnFocusRef]);

  // After the commit: React puts focus back where it was while it updates the page.
  useEffect(() => {
    if (!open) return;
    return () => {
      release.current?.();
      release.current = null;
    };
  }, [open, dialogRef, initialFocusRef, returnFocusRef]);
}
