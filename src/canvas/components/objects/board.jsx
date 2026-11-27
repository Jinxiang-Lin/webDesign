import { useMemo, useEffect } from "react";

export function Board({ board, shapes, setBoards }) {
  const detectChildren = useMemo(() => {
    return shapes.filter((shape) => {
      // Total area of the shape
      const shapeArea = shape.width * shape.height;

      if (shapeArea <= 0) return false;

      // Find the intersection boundaries
      const left = Math.max(shape.x, board.x);
      const top = Math.max(shape.y, board.y);
      const right = Math.min(shape.x + shape.width, board.x + board.width);
      const bottom = Math.min(shape.y + shape.height, board.y + board.height);

      // Calculate the area inside the board
      const intersectionWidth = Math.max(0, right - left);
      const intersectionHeight = Math.max(0, bottom - top);

      const intersectionArea = intersectionWidth * intersectionHeight;

      // More than 50% of the shape must be inside
      return intersectionArea / shapeArea > 0.5;
    });
  }, [shapes, board.id, board.x, board.y, board.width, board.height]);

  useEffect(() => {
    const childrenId = detectChildren.map((child) => child.id);

    setBoards((prevBoards) =>
      prevBoards.map((b) => {
        if (b.id !== board.id) return b;

        // Check whether children have changed
        const unchanged =
          b.childrenId?.length === childrenId.length &&
          b.childrenId?.every((id, index) => id === childrenId[index]);

        if (unchanged) return b;

        return {
          ...b,
          childrenId,
        };
      }),
    );
  }, [detectChildren, board.id, setBoards]);
  return (
    <div
      data-object-id={board.id}
      style={{
        position: "absolute",
        left: board.x,
        top: board.y,
        width: board.width,
        height: board.height,
        zIndex: 0,
        backgroundColor: "var(--color-white)",
        overflow: "hidden",
      }}
    >
      {detectChildren.map((child) => {
        return (
          <div
            key={child.id}
            data-object-id={child.id}
            style={{
              position: "absolute",
              left: child.x - board.x,
              top: child.y - board.y,
              width: child.width,
              height: child.height,
              zIndex: 1,
              backgroundColor: "var(--color-shape)",
            }}
          />
        );
      })}
    </div>
  );
}
