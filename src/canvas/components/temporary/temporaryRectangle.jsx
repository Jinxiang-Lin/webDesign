export function TemporaryRect({ cursorSelector, preview, toolsName }) {
  if (!preview) return null;

  if (cursorSelector === toolsName.selector) {
    return (
      <div
        style={{
          position: "absolute",
          left: preview.x,
          top: preview.y,
          width: preview.width,
          height: preview.height,
          zIndex: 2,
          border: "1px dashed green",
          background: "rgba(0, 255, 149, 0.1)",
          pointerEvents: "none",
        }}
      />
    );
  } else if (cursorSelector === toolsName.rectangle) {
    return (
      <div
        style={{
          position: "absolute",
          left: preview.x,
          top: preview.y,
          width: preview.width,
          height: preview.height,
          zIndex: 1,
          border: "2px solid var(--border-selected)",
          backgroundColor: "var(--color-shape)",
          pointerEvents: "none",
        }}
      />
    );
  } else if (cursorSelector === toolsName.board) {
    return (
      <div
        style={{
          position: "absolute",
          left: preview.x,
          top: preview.y,
          width: preview.width,
          height: preview.height,
          zIndex: 0,
          border: "2px solid var(--border-selected)",
          backgroundColor: "var(--color-white)",
          pointerEvents: "none",
        }}
      />
    );
  }

  return null;
}
