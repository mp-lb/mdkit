import type { EditorView } from "@tiptap/pm/view";
import { getSearchMatchTop } from "./getSearchMatchTop";
import { isScrollContainer } from "./isScrollContainer";
import type { MarkdownSearchMatch } from "./MarkdownSearchExtension";

export type MarkdownSearchMarker = {
  /** Index of the first match the marker stands for. */
  matchIndex: number;
  /** Position along the scroll track, from 0 (top) to 1 (bottom). */
  offset: number;
};

/** Smallest gap, in track pixels, between two markers before they merge. */
const markerMergeDistance = 3;

/**
 * Places a marker on the scroll track for each match, merging matches that
 * would overlap. Returns no markers when the surface doesn't scroll.
 */
export const measureSearchMarkers = (
  view: EditorView,
  surface: HTMLElement,
  matches: readonly MarkdownSearchMatch[],
): MarkdownSearchMarker[] => {
  if (matches.length === 0 || !isScrollContainer(surface)) {
    return [];
  }

  const contentTop = surface.getBoundingClientRect().top - surface.scrollTop;
  const markers: MarkdownSearchMarker[] = [];
  let lastTrackPosition = -Infinity;

  matches.forEach((match, matchIndex) => {
    const top = getSearchMatchTop(view, match.from);

    if (top === null) {
      return;
    }

    const offset = Math.min(
      Math.max((top - contentTop) / surface.scrollHeight, 0),
      1,
    );

    const trackPosition = offset * surface.clientHeight;

    if (trackPosition - lastTrackPosition < markerMergeDistance) {
      return;
    }

    lastTrackPosition = trackPosition;
    markers.push({ matchIndex, offset });
  });

  return markers;
};
