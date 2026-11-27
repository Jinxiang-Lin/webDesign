import style from "./canvas.module.css";
import InfiniteCanvas from "./components/InfiniteCanvas";
import { useState } from "react";
function CanvasMiddle({
  activePage,
  shapes,
  setShapes,
  boards,
  setBoards,
  selectObject,
  deselectAll,
}) {
  return (
    <section className={style.middle}>
      <InfiniteCanvas
        activePage={activePage}
        shapes={shapes}
        setShapes={setShapes}
        boards={boards}
        setBoards={setBoards}
        selectObject={selectObject}
        deselectAll={deselectAll}
      />
    </section>
  );
}
export default CanvasMiddle;
