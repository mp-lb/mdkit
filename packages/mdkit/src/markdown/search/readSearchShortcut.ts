export type MarkdownSearchShortcut = "find" | "next" | "previous";

/** Reads Ctrl/Cmd+F (find) and Ctrl/Cmd+G or Shift+Ctrl/Cmd+G (next/previous). */
export const readSearchShortcut = (
  event: KeyboardEvent,
): MarkdownSearchShortcut | null => {
  if (!(event.metaKey || event.ctrlKey) || event.altKey) {
    return null;
  }

  const key = event.key.toLocaleLowerCase();

  if (key === "f" && !event.shiftKey) {
    return "find";
  }

  if (key === "g") {
    return event.shiftKey ? "previous" : "next";
  }

  return null;
};
