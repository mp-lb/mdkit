import { useEffect, useRef, type RefObject } from "react";
import { findShortcutOwner } from "./findShortcutOwner";
import { handlesSearchShortcut } from "./handlesSearchShortcut";
import {
  readSearchShortcut,
  type MarkdownSearchShortcut,
} from "./readSearchShortcut";

type UseMarkdownSearchShortcutsOptions = {
  enabled: boolean;
  isOpen: boolean;
  onShortcut: (shortcut: MarkdownSearchShortcut) => void;
  surfaceRef: RefObject<HTMLElement | null>;
};

/**
 * Routes Ctrl/Cmd+F and Ctrl/Cmd+G to the surface that should take them, and
 * keeps track of which surface owns them when nothing has focus.
 */
export const useMarkdownSearchShortcuts = ({
  enabled,
  isOpen,
  onShortcut,
  surfaceRef,
}: UseMarkdownSearchShortcutsOptions) => {
  const onShortcutRef = useRef(onShortcut);
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    onShortcutRef.current = onShortcut;
    isOpenRef.current = isOpen;
  }, [isOpen, onShortcut]);

  useEffect(() => {
    const surface = surfaceRef.current;

    if (!enabled || !surface) {
      return;
    }

    const claim = () => findShortcutOwner.claim(surface);

    const handleKeyDown = (event: KeyboardEvent) => {
      const shortcut = readSearchShortcut(event);

      if (!shortcut || !handlesSearchShortcut(surface)) {
        return;
      }

      if (shortcut !== "find" && !isOpenRef.current) {
        return;
      }

      event.preventDefault();
      onShortcutRef.current(shortcut);
    };

    claim();
    surface.addEventListener("pointerdown", claim);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      findShortcutOwner.release(surface);
      surface.removeEventListener("pointerdown", claim);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled, surfaceRef]);
};
