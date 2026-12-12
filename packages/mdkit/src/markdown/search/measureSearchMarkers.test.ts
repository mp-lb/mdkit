import { describe, expect, it } from "vitest";
import { measureSearchMarkers } from "./measureSearchMarkers";
import {
  createScrollingSurface,
  createViewWithTops,
} from "../../test/searchTestDoubles";

describe("measureSearchMarkers", () => {
  it("places markers along the track and merges ones that overlap", () => {
    // Content starts at 100 - 400 = -300 in the viewport.
    const surface = createScrollingSurface({
      clientHeight: 500,
      scrollHeight: 2000,
      scrollTop: 400,
      top: 100,
    });

    const view = createViewWithTops({ 1: -300, 2: -299, 3: 700 });

    const markers = measureSearchMarkers(view, surface, [
      { from: 1, to: 2 },
      { from: 2, to: 3 },
      { from: 3, to: 4 },
    ]);

    expect(markers).toEqual([
      { matchIndex: 0, offset: 0 },
      { matchIndex: 2, offset: 0.5 },
    ]);
  });

  it("returns no markers when the surface doesn't scroll", () => {
    const surface = createScrollingSurface({
      clientHeight: 500,
      scrollHeight: 500,
      scrollTop: 0,
      top: 0,
    });

    expect(
      measureSearchMarkers(createViewWithTops({}), surface, [
        { from: 1, to: 2 },
      ]),
    ).toEqual([]);
  });
});
