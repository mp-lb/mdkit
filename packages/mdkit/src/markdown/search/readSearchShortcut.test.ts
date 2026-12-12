import { describe, expect, it } from "vitest";
import { readSearchShortcut } from "./readSearchShortcut";

const keyDown = (init: KeyboardEventInit) => new KeyboardEvent("keydown", init);

describe("readSearchShortcut", () => {
  it("reads find, next and previous with Ctrl or Cmd", () => {
    expect(readSearchShortcut(keyDown({ ctrlKey: true, key: "f" }))).toBe(
      "find",
    );
    expect(readSearchShortcut(keyDown({ metaKey: true, key: "g" }))).toBe(
      "next",
    );
    expect(
      readSearchShortcut(keyDown({ ctrlKey: true, key: "G", shiftKey: true })),
    ).toBe("previous");
  });

  it("ignores plain keys and Alt combinations", () => {
    expect(readSearchShortcut(keyDown({ key: "f" }))).toBeNull();
    expect(
      readSearchShortcut(keyDown({ altKey: true, ctrlKey: true, key: "f" })),
    ).toBeNull();
  });
});
