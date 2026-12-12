/** Whether the element scrolls its own content vertically. */
export const isScrollContainer = (element: HTMLElement) =>
  element.scrollHeight > element.clientHeight &&
  ["auto", "scroll"].includes(getComputedStyle(element).overflowY);
