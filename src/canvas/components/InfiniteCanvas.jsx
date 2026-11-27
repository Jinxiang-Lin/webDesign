import { useState, useRef, useEffect } from "react";
import styles from "./components.module.css";
import { createCameraController } from "./camera/cameraController";
import ToolSelector from "./selector/toolSelector";
import { tools, toolsName } from "./tools/tools";
import { TemporaryRect } from "./temporary/temporaryRectangle";
import ObjRenderManager from "./objects/objsRenderManager";
import CustomShape from "./customShape";

//try to test to make ai generate the exact same as designed
// create a generate button and sent the states which contains state properties to llm
export default function InfiniteCanvas({
  activePage,

  shapes,
  setShapes,
  boards,
  setBoards,
  deselectAll,
  selectObject,
}) {
  const workAreaRef = useRef(null);

  const [preview, setPreview] = useState(null);
  const [isSpacePressed, setIsSpacePressed] = useState(false);
  const [cursorSelector, setCursorSelector] = useState(toolsName.rectangle);
  const cameraController = useRef(null);
  if (cameraController.current === null) {
    cameraController.current = createCameraController();
  }

  const [camera, setCamera] = useState({
    x: 0,
    y: 0,
    zoom: 1,
  });

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === "Space") {
        event.preventDefault();

        if (!event.repeat) {
          setIsSpacePressed(true);
        }
      }
    };

    const handleKeyUp = (event) => {
      if (event.code === "Space") {
        setIsSpacePressed(false);
      }
    };

    const handleBlur = () => {
      setIsSpacePressed(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  const activeTool = tools[cursorSelector];

  const currentInteraction = isSpacePressed
    ? cameraController.current
    : activeTool;

  const context = {
    workAreaRef,
    camera,
    cursorSelector,
    toolsName,
    setCamera,
    shapes,
    boards,
    setShapes,
    setBoards,
    setPreview,
    // setSelectedObjs,
    setCursorSelector,
    activePage,
    selectObject,
    deselectAll,
  };

  // Pointer events
  const handlePointerDown = (event) => {
    currentInteraction.onPointerDown(event, context);
  };

  const handlePointerMove = (event) => {
    currentInteraction.onPointerMove(event, context);
  };

  const handlePointerUp = (event) => {
    currentInteraction.onPointerUp(event, context);
  };

  const handlePointerCancel = (event) => {
    currentInteraction.onPointerCancel?.(event, context);
  };
  if (!activePage) {
    return <div>create an page</div>;
  }
  return (
    <div
      ref={workAreaRef}
      className={styles.viewPort}
      style={{
        cursor: isSpacePressed
          ? cameraController.current.isDragging
            ? "grabbing"
            : "grab"
          : activeTool.cursor,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onWheel={(event) => {
        cameraController.current.onWheel(event, context);
      }}
    >
      <ToolSelector
        cursorSelector={cursorSelector}
        setCursorSelector={setCursorSelector}
      />

      {/* WORLD */}
      <div
        style={{
          transform: `
            translate(
              ${-camera.x * camera.zoom}px,
              ${-camera.y * camera.zoom}px
            )
            scale(${camera.zoom})
          `,
          transformOrigin: "top left",
          pointerEvents: "auto",
          position: "relative",
        }}
      >
        {/* Actual rectangles */}
        <div style={{ position: "relative" }}>
          <ObjRenderManager
            shapes={shapes}
            boards={boards}
            setBoards={setBoards}
            activePage={activePage}
            selectObject={selectObject}
          />
        </div>
        <TemporaryRect
          cursorSelector={cursorSelector}
          preview={preview}
          toolsName={toolsName}
        />
      </div>
    </div>
  );
}
