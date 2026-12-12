import type { Editor } from "@tiptap/core";
import { useEffect, useState, type RefObject } from "react";
import type { MarkdownSearchMatch } from "./MarkdownSearchExtension";
import {
  measureSearchMarkers,
  type MarkdownSearchMarker,
} from "./measureSearchMarkers";

type UseMarkdownSearchMarkersOptions = {
  editor: Editor | null;
  matches: readonly MarkdownSearchMatch[];
  surfaceRef: RefObject<HTMLElement | null>;
};

export type MarkdownSearchMarkersState = {
  markers: MarkdownSearchMarker[];
  /** Width of the surface's own scrollbar, so markers sit just inside it. */
  scrollbarWidth: number;
};

const emptyMarkersState: MarkdownSearchMarkersState = {
  markers: [],
  scrollbarWidth: 0,
};

/** Measures where matches sit along the surface's scroll track. */
export const useMarkdownSearchMarkers = ({
  editor,
  matches,
  surfaceRef,
}: UseMarkdownSearchMarkersOptions) => {
  const [state, setState] =
    useState<MarkdownSearchMarkersState>(emptyMarkersState);

  useEffect(() => {
    const surface = surfaceRef.current;

    if (!editor || !surface || matches.length === 0) {
      setState(emptyMarkersState);
      return;
    }

    let frame = 0;

    const measure = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setState({
          markers: measureSearchMarkers(editor.view, surface, matches),
          scrollbarWidth: surface.offsetWidth - surface.clientWidth,
        });
      });
    };

    measure();

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);

    resizeObserver?.observe(surface);
    resizeObserver?.observe(editor.view.dom);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
    };
  }, [editor, matches, surfaceRef]);

  return state;
};
