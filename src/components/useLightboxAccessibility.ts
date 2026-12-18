"use client";

import { useCallback, useEffect, useRef } from "react";

interface UseLightboxAccessibilityOptions {
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Shared lightbox accessibility hook: moves focus into the dialog on open,
 * traps Tab / Shift+Tab focus, disables background interaction via inert,
 * supports Escape / Arrow navigation, and restores focus on close.
 */
export function useLightboxAccessibility({
  isOpen,
  onClose,
  onPrev,
  onNext,
}: UseLightboxAccessibilityOptions) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const callbacksRef = useRef({ onClose, onPrev, onNext });
  useEffect(() => {
    callbacksRef.current = { onClose, onPrev, onNext };
  });

  const rememberTrigger = useCallback((element?: HTMLElement | null) => {
    triggerRef.current =
      element ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const trigger = triggerRef.current;
        if (trigger && trigger.isConnected) {
          requestAnimationFrame(() => trigger.focus());
        }
      }
      return;
    }

    wasOpenRef.current = true;

    // Mark background body children inert while the portal modal is open.
    const previousInertStates: Array<{ el: HTMLElement; prev: boolean }> = [];
    const dialogNode = dialogRef.current;
    for (const child of Array.from(document.body.children)) {
      if (
        child instanceof HTMLElement &&
        child !== dialogNode &&
        (!dialogNode || !child.contains(dialogNode))
      ) {
        previousInertStates.push({ el: child, prev: child.inert });
        child.inert = true;
      }
    }

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        callbacksRef.current.onClose();
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        callbacksRef.current.onPrev();
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        callbacksRef.current.onNext();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (!dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      for (const { el, prev } of previousInertStates) {
        el.inert = prev;
      }
    };
  }, [isOpen]);

  return {
    dialogRef,
    closeButtonRef,
    rememberTrigger,
  };
}
