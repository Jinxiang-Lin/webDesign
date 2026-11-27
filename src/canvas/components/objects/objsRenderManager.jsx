import { Board } from "./board";
import { useMemo } from "react";
function ObjRenderManager({ shapes, boards, setBoards, activePage }) {
  const activeShapes = useMemo(
    () => shapes.filter((shape) => shape.pageId === activePage),
    [shapes, activePage],
  );

  const activeBoards = useMemo(
    () => boards.filter((board) => board.pageId === activePage),
    [boards, activePage],
  );

  const renderShape = () => {
    const globalShapes = activeShapes.filter((rect) => {
      return !activeBoards.some((board) => board.childrenId?.includes(rect.id));
    });
    return globalShapes.map((rect) => (
      <div
        key={rect.id}
        data-object-id={rect.id}
        style={{
          position: "absolute",
          left: rect.x,
          top: rect.y,
          width: rect.width,
          height: rect.height,
          zIndex: 1,
          backgroundColor: "var(--color-shape)",
        }}
      />
    ));
  };
  const renderBoards = () => {
    return activeBoards.map((board) => (
      <Board
        key={board.id}
        board={board}
        shapes={shapes}
        setBoards={setBoards}
      />
    ));
  };
  const selectedObjOutline = () => {
    const selectedObj =
      activeShapes.find((obj) => obj.isSelected) ||
      activeBoards.find((obj) => obj.isSelected);

    if (!selectedObj) return null;

    return (
      <div
        key={selectedObj.id}
        style={{
          position: "absolute",
          left: selectedObj.x,
          top: selectedObj.y,
          width: selectedObj.width,
          height: selectedObj.height,
          border: "2px solid var(--border-selected)",
          pointerEvents: "none",
          boxSizing: "border-box",
          zIndex: 2,
        }}
      />
    );
  };
  return (
    <>
      {renderShape()}
      {renderBoards()}
      {selectedObjOutline()}
    </>
  );
}

export default ObjRenderManager;
