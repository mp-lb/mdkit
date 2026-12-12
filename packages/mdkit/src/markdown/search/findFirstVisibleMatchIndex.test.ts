import { describe, expect, it } from "vitest";
import { findFirstVisibleMatchIndex } from "./findFirstVisibleMatchIndex";
import {
  createScrollingSurface,
  createViewWithTops,
} from "../../test/searchTestDoubles";

const matches = [
  { from: 1, to: 2 },
  { from: 10, to: 11 },
  { from: 20, to: 21 },
];

const surface = createScrollingSurface({
  clientHeight: 500,
  scrollHeight: 2000,
  scrollTop: 400,
  top: 100,
});

describe("findFirstVisibleMatchIndex", () => {
  it("starts at the first match at or below the top of the view", () => {
    const view = createViewWithTops({ 1: -300, 10: 150, 20: 400 });

    expect(findFirstVisibleMatchIndex(view, surface, matches)).toBe(1);
  });

  it("falls back to the first match when every match is above the view", () => {
    const view = createViewWithTops({ 1: -300, 10: -200, 20: 50 });

    expect(findFirstVisibleMatchIndex(view, surface, matches)).toBe(0);
  });
});
