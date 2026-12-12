import type { Node } from "@tiptap/pm/model";
import type { MarkdownSearchMatch } from "./MarkdownSearchExtension";

type FindMarkdownSearchMatchesOptions = {
  caseSensitive: boolean;
  query: string;
};

/** Finds every occurrence of `query` in the document's text nodes. */
export const findMarkdownSearchMatches = (
  document: Node,
  { caseSensitive, query }: FindMarkdownSearchMatchesOptions,
): MarkdownSearchMatch[] => {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length === 0) {
    return [];
  }

  const needle = caseSensitive
    ? trimmedQuery
    : trimmedQuery.toLocaleLowerCase();

  const matches: MarkdownSearchMatch[] = [];

  document.descendants((node, position) => {
    if (!node.isText || typeof node.text !== "string") {
      return;
    }

    const text = caseSensitive ? node.text : node.text.toLocaleLowerCase();
    let fromIndex = text.indexOf(needle);

    while (fromIndex >= 0) {
      matches.push({
        from: position + fromIndex,
        to: position + fromIndex + needle.length,
      });

      fromIndex = text.indexOf(needle, fromIndex + needle.length);
    }
  });

  return matches;
};
