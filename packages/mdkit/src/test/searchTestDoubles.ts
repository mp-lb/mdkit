import type { EditorView } from "@tiptap/pm/view";

/** A view whose positions sit at the given viewport tops. */
export const createViewWithTops = (tops: Record<number, number>) =>
  ({
    coordsAtPos: (position: number) => ({ top: tops[position] ?? 0 }),
  }) as unknown as EditorView;

/** A scrolling surface with the given viewport top and sizes. */
export const createScrollingSurface = ({
  clientHeight,
  scrollHeight,
  scrollTop,
  top,
}: {
  clientHeight: number;
  scrollHeight: number;
  scrollTop: number;
  top: number;
}) => {
  const surface = document.createElement("div");

  surface.style.overflowY = "auto";
  Object.defineProperties(surface, {
    clientHeight: { value: clientHeight },
    scrollHeight: { value: scrollHeight },
    scrollTop: { value: scrollTop },
  });
  surface.getBoundingClientRect = () => ({ top }) as DOMRect;

  return surface;
};
