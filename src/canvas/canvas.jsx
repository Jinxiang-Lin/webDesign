import CanvasLeft from "./canvasLeft";
import CanvasMiddle from "./canvasMiddle";
import CanvasRight from "./canvasRight";
import style from "./canvas.module.css";
import { useState } from "react";

function Canvas() {
  const [activePage, setActivePage] = useState("");

  const [shapes, setShapes] = useState([]);
  const [boards, setBoards] = useState([]);
  const deselectAll = () => {
    setShapes((prev) => prev.map((s) => ({ ...s, isSelected: false })));
    setBoards((prev) => prev.map((b) => ({ ...b, isSelected: false })));
  };
  const selectObject = (id) => {
    setShapes((prev) =>
      prev.map((shape) => ({
        ...shape,
        isSelected: shape.id === id,
      })),
    );

    setBoards((prev) =>
      prev.map((board) => ({
        ...board,
        isSelected: board.id === id,
      })),
    );
  };
  return (
    <div className={style.horizontalLayout}>
      <CanvasLeft setActivePage={setActivePage} deselectAll={deselectAll} />
      <CanvasMiddle
        activePage={activePage}
        shapes={shapes}
        setShapes={setShapes}
        boards={boards}
        setBoards={setBoards}
        selectObject={selectObject}
        deselectAll={deselectAll}
      />
      <CanvasRight shapes={shapes} boards={boards} />
    </div>
  );
}
export default Canvas;
