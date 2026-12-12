import type { EditorView } from "@tiptap/pm/view";
import { getSearchMatchTop } from "./getSearchMatchTop";
import { isScrollContainer } from "./isScrollContainer";
import type { MarkdownSearchMatch } from "./MarkdownSearchExtension";

/**
 * Index of the first match at or below the top of what the reader can see, so
 * a new search starts where they are rather than at the top of the document.
 * Falls back to the first match when every match is above the view.
 */
export const findFirstVisibleMatchIndex = (
  view: EditorView,
  surface: HTMLElement,
  matches: readonly MarkdownSearchMatch[],
) => {
  const visibleTop = isScrollContainer(surface)
    ? surface.getBoundingClientRect().top
    : 0;

  const index = matches.findIndex((match) => {
    const top = getSearchMatchTop(view, match.from);

    return top !== null && top >= visibleTop;
  });

  return Math.max(index, 0);
};
