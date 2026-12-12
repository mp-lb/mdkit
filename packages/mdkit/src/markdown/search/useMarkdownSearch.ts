import type { Editor } from "@tiptap/core";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import { findFirstVisibleMatchIndex } from "./findFirstVisibleMatchIndex";
import { findMarkdownSearchMatches } from "./findMarkdownSearchMatches";
import {
  markdownSearchPluginKey,
  type MarkdownSearchMatch,
} from "./MarkdownSearchExtension";
import type { MarkdownSearchShortcut } from "./readSearchShortcut";
import { useMarkdownSearchMarkers } from "./useMarkdownSearchMarkers";
import { useMarkdownSearchShortcuts } from "./useMarkdownSearchShortcuts";

type UseMarkdownSearchOptions = {
  editor: Editor | null;
  enabled: boolean;
  /** Changes whenever the document does, so matches are found again. */
  markdownValue: string;
  surfaceRef: RefObject<HTMLElement | null>;
};

const emptyMatches: MarkdownSearchMatch[] = [];

const showMatches = (
  editor: Editor,
  matches: readonly MarkdownSearchMatch[],
  activeIndex: number,
) => {
  editor.view.dispatch(
    editor.state.tr
      .setMeta(markdownSearchPluginKey, { activeIndex, matches })
      .setMeta("addToHistory", false),
  );
};

const scrollActiveMatchIntoView = (surface: HTMLElement | null) => {
  window.requestAnimationFrame(() => {
    const activeMatch = surface?.querySelector(
      ".mp-lb-mdkit-search-match-active",
    );

    if (activeMatch && "scrollIntoView" in activeMatch) {
      activeMatch.scrollIntoView({ block: "center", inline: "nearest" });
    }
  });
};

/** State and actions for the editor's find bar and its scroll markers. */
export const useMarkdownSearch = ({
  editor,
  enabled,
  markdownValue,
  surfaceRef,
}: UseMarkdownSearchOptions) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const anchoredSearchRef = useRef<string | null>(null);
  const [openRequested, setOpenRequested] = useState(false);
  const [query, setQuery] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const isOpen = enabled && openRequested;

  const matches = useMemo(
    () =>
      editor && isOpen
        ? findMarkdownSearchMatches(editor.state.doc, { caseSensitive, query })
        : emptyMatches,
    // The document changes with markdownValue, which editor.state hides.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [caseSensitive, editor, isOpen, markdownValue, query],
  );

  const shownIndex = Math.min(activeIndex, Math.max(matches.length - 1, 0));

  const selectMatch = useCallback(
    (index: number) => {
      if (matches.length === 0) {
        return;
      }

      setActiveIndex((index + matches.length) % matches.length);
      scrollActiveMatchIntoView(surfaceRef.current);
    },
    [matches.length, surfaceRef],
  );

  const selectNext = useCallback(
    () => selectMatch(shownIndex + 1),
    [selectMatch, shownIndex],
  );

  const selectPrevious = useCallback(
    () => selectMatch(shownIndex - 1),
    [selectMatch, shownIndex],
  );

  const open = useCallback(() => {
    setOpenRequested(true);
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });
  }, []);

  const close = useCallback(() => {
    setOpenRequested(false);

    if (!editor?.isEditable) {
      return;
    }

    const activeMatch = matches[shownIndex];

    if (!activeMatch) {
      editor.commands.focus();
      return;
    }

    editor
      .chain()
      .focus()
      .setTextSelection({ from: activeMatch.from, to: activeMatch.to })
      .scrollIntoView()
      .run();
  }, [editor, matches, shownIndex]);

  const handleShortcut = useCallback(
    (shortcut: MarkdownSearchShortcut) => {
      if (shortcut === "find") {
        open();
      } else if (shortcut === "next") {
        selectNext();
      } else {
        selectPrevious();
      }
    },
    [open, selectNext, selectPrevious],
  );

  useMarkdownSearchShortcuts({
    enabled: enabled && Boolean(editor),
    isOpen,
    onShortcut: handleShortcut,
    surfaceRef,
  });

  const markersState = useMarkdownSearchMarkers({
    editor,
    matches,
    surfaceRef,
  });

  // A new search (or reopening the bar) starts at the first match the reader
  // can see. Edits to the document keep the current match instead.
  useEffect(() => {
    const searchKey = isOpen ? `${caseSensitive}:${query}` : null;

    if (searchKey === anchoredSearchRef.current) {
      return;
    }

    anchoredSearchRef.current = searchKey;

    const surface = surfaceRef.current;

    if (!editor || !surface || matches.length === 0) {
      setActiveIndex(0);
      return;
    }

    selectMatch(findFirstVisibleMatchIndex(editor.view, surface, matches));
  }, [caseSensitive, editor, isOpen, matches, query, selectMatch, surfaceRef]);

  useEffect(() => {
    if (editor) {
      showMatches(editor, matches, shownIndex);
    }
  }, [editor, matches, shownIndex]);

  return {
    isOpen,
    markers: markersState.markers,
    panel: {
      activeMatchNumber: matches.length === 0 ? 0 : shownIndex + 1,
      caseSensitive,
      inputRef,
      matchCount: matches.length,
      onCaseSensitiveChange: setCaseSensitive,
      onClose: close,
      onNext: selectNext,
      onPrevious: selectPrevious,
      onQueryChange: setQuery,
      query,
    },
    scrollbarWidth: markersState.scrollbarWidth,
    selectMatch,
    shownIndex,
  };
};
