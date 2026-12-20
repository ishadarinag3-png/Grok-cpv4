'use client';

import { useEffect, type RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(', ');

function getVisibleFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return nodes.filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') {
      return false;
    }
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

interface UseModalFocusTrapOptions {
  open: boolean;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  onClose: () => void;
}

/**
 * Shared accessible modal behavior (Findings #8 & #9):
 * - Traps Tab / Shift+Tab inside the dialog or drawer
 * - Dismisses on Escape
 * - Moves focus into the dialog on open and restores focus to the trigger on close
 * - Marks background sibling subtrees aria-hidden + inert while open
 * - Locks body scroll cleanly
 */
export function useModalFocusTrap({
  open,
  containerRef,
  initialFocusRef,
  onClose,
}: UseModalFocusTrapOptions): void {
  useEffect(() => {
    if (!open) return;

    const container = containerRef.current;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Mark background siblings of ancestor chain inert & aria-hidden while modal is open
    const hiddenSiblings: Array<{
      el: HTMLElement;
      prevAriaHidden: string | null;
      prevInert: boolean;
    }> = [];

    if (container) {
      let current: HTMLElement | null = container;
      while (current && current.parentElement && current !== document.body) {
        const parent: HTMLElement = current.parentElement;
        for (const sibling of Array.from(parent.children)) {
          if (sibling === current || !(sibling instanceof HTMLElement)) continue;
          const tag = sibling.tagName.toLowerCase();
          if (tag === 'script' || tag === 'style' || tag === 'link') continue;
          hiddenSiblings.push({
            el: sibling,
            prevAriaHidden: sibling.getAttribute('aria-hidden'),
            prevInert: Boolean((sibling as HTMLElement & { inert?: boolean }).inert),
          });
          sibling.setAttribute('aria-hidden', 'true');
          try {
            (sibling as HTMLElement & { inert?: boolean }).inert = true;
          } catch {
            // Older browser fallback relies on aria-hidden + keyboard trap
          }
        }
        current = parent;
      }
    }

    const focusInitial = () => {
      const target = initialFocusRef?.current;
      if (target && typeof target.focus === 'function') {
        target.focus();
        return;
      }
      if (container) {
        const focusables = getVisibleFocusableElements(container);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          container.focus();
        }
      }
    };

    const frameId = window.requestAnimationFrame(focusInitial);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !container) return;

      const focusables = getVisibleFocusableElements(container);
      if (focusables.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !container.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !container.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;

      for (const item of hiddenSiblings) {
        if (item.prevAriaHidden === null) {
          item.el.removeAttribute('aria-hidden');
        } else {
          item.el.setAttribute('aria-hidden', item.prevAriaHidden);
        }
        try {
          (item.el as HTMLElement & { inert?: boolean }).inert = item.prevInert;
        } catch {
          // Ignore
        }
      }

      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [open, containerRef, initialFocusRef, onClose]);
}
