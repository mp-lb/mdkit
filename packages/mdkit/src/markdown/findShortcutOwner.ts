const claimedSurfaces: HTMLElement[] = [];

/**
 * Decides which searchable surface handles the find shortcut when nothing on
 * the page has focus (for example in a read-only document, which can't take
 * focus). The surface most recently mounted or clicked wins.
 */
export const findShortcutOwner = {
  claim(surface: HTMLElement) {
    findShortcutOwner.release(surface);
    claimedSurfaces.push(surface);
  },
  owns(surface: HTMLElement) {
    return claimedSurfaces.at(-1) === surface;
  },
  release(surface: HTMLElement) {
    const index = claimedSurfaces.indexOf(surface);

    if (index >= 0) {
      claimedSurfaces.splice(index, 1);
    }
  },
};
