import { findShortcutOwner } from "./findShortcutOwner";

/**
 * Whether a surface should take a search shortcut: focus is inside it, or
 * nothing has focus and it is the surface most recently mounted or clicked.
 */
export const handlesSearchShortcut = (surface: HTMLElement) => {
  const focusedElement = document.activeElement;

  if (focusedElement instanceof Element && surface.contains(focusedElement)) {
    return true;
  }

  const nothingFocused = !focusedElement || focusedElement === document.body;

  return nothingFocused && findShortcutOwner.owns(surface);
};
