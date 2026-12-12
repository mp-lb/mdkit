import { joinClassNames } from "../../ui/joinClassNames";
import type { MarkdownSearchMarker } from "./measureSearchMarkers";

type MarkdownSearchMarkersProps = {
  activeMatchIndex: number;
  markers: readonly MarkdownSearchMarker[];
  onSelect: (matchIndex: number) => void;
  scrollbarWidth: number;
};

/** Marks where matches sit along the scrollbar; click one to jump to it. */
export const MarkdownSearchMarkers = ({
  activeMatchIndex,
  markers,
  onSelect,
  scrollbarWidth,
}: MarkdownSearchMarkersProps) => {
  if (markers.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="mp-lb-mdkit-search-markers"
      style={{ right: scrollbarWidth }}
    >
      {markers.map((marker, index) => {
        const nextMarker = markers[index + 1];

        const isActive =
          activeMatchIndex >= marker.matchIndex &&
          (!nextMarker || activeMatchIndex < nextMarker.matchIndex);

        return (
          <button
            key={marker.matchIndex}
            className={joinClassNames(
              "mp-lb-mdkit-search-marker",
              isActive && "mp-lb-mdkit-search-marker-active",
            )}
            onClick={() => onSelect(marker.matchIndex)}
            style={{ top: `${marker.offset * 100}%` }}
            tabIndex={-1}
            type="button"
          />
        );
      })}
    </div>
  );
};
