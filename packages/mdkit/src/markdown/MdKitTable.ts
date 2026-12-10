import { renderTableToMarkdown, Table } from "@tiptap/extension-table";

/**
 * Tiptap's table, serialized without the blank lines its default markdown
 * renderer adds around the table (the document serializer already separates
 * blocks).
 */
export const MdKitTable = Table.extend({
  renderMarkdown: (node, helpers) =>
    renderTableToMarkdown(node, helpers).replace(/^\n+|\n+$/g, ""),
}).configure({
  resizable: false,
});
