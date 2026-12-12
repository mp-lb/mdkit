import type { EditorView } from "@tiptap/pm/view";

/** Viewport top of a document position, or null when it can't be measured. */
export const getSearchMatchTop = (view: EditorView, position: number) => {
  try {
    return view.coordsAtPos(position).top;
  } catch {
    return null;
  }
};
