import { Schema } from "@tiptap/pm/model";
import { describe, expect, it } from "vitest";
import { findMarkdownSearchMatches } from "./findMarkdownSearchMatches";

const schema = new Schema({
  nodes: {
    doc: { content: "paragraph+" },
    paragraph: { content: "text*" },
    text: {},
  },
});

const createDocument = (...paragraphs: string[]) =>
  schema.node(
    "doc",
    null,
    paragraphs.map((text) => schema.node("paragraph", null, schema.text(text))),
  );

describe("findMarkdownSearchMatches", () => {
  it("finds every match across text nodes, ignoring case by default", () => {
    const document = createDocument("Find me. find ME", "FIND");

    expect(
      findMarkdownSearchMatches(document, {
        caseSensitive: false,
        query: "find",
      }),
    ).toEqual([
      { from: 1, to: 5 },
      { from: 10, to: 14 },
      { from: 19, to: 23 },
    ]);
  });

  it("only finds exact case when case sensitive", () => {
    const document = createDocument("Find me. find ME");

    expect(
      findMarkdownSearchMatches(document, {
        caseSensitive: true,
        query: "find",
      }),
    ).toEqual([{ from: 10, to: 14 }]);
  });

  it("finds nothing for a blank query", () => {
    const document = createDocument("Anything");

    expect(
      findMarkdownSearchMatches(document, {
        caseSensitive: false,
        query: "  ",
      }),
    ).toEqual([]);
  });
});
