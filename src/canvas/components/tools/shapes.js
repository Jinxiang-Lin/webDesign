export function createShape() {
  return {
    cursor: "crosshair",
    startPos: null,
    isDragging: false,
    hasMoved: false,
    activeIndex: null,

    getWorldPosition(event, context) {
      const { workAreaRef, camera } = context;
      const bounds = workAreaRef.current.getBoundingClientRect();

      return {
        x: (event.clientX - bounds.left) / camera.zoom + camera.x,
        y: (event.clientY - bounds.top) / camera.zoom + camera.y,
      };
    },

    onPointerDown(event, context) {
      if (event.button !== 0) return;
      event.preventDefault();
      this.isDragging = true;
      this.hasMoved = false;
      this.startPos = this.getWorldPosition(event, context);
    },

    onPointerMove(event, context) {
      if (!this.isDragging) return;

      const position = this.getWorldPosition(event, context);

      const width = position.x - this.startPos.x;
      const height = position.y - this.startPos.y;

      if (Math.abs(width) > 2 || Math.abs(height) > 2) {
        this.hasMoved = true;
      }

      if (!this.hasMoved) return;

      // Update temporary preview here if needed.
      context.setPreview({
        x: Math.min(this.startPos.x, position.x),
        y: Math.min(this.startPos.y, position.y),
        width: Math.abs(width),
        height: Math.abs(height),
      });
    },

    onPointerUp(event, context) {
      if (!this.isDragging) return;

      const { setPreview, setCursorSelector } = context;

      const position = this.getWorldPosition(event, context);

      const width = position.x - this.startPos.x;
      const height = position.y - this.startPos.y;

      const rectangle = this.hasMoved
        ? {
            x: Math.min(this.startPos.x, position.x),
            y: Math.min(this.startPos.y, position.y),
            width: Math.abs(width),
            height: Math.abs(height),
          }
        : {
            x: this.startPos.x,
            y: this.startPos.y,
            width: 100,
            height: 100,
          };
      if (context.cursorSelector === context.toolsName.rectangle) {
        const newId = crypto.randomUUID();
        context.setShapes((prev) => [
          ...prev,
          {
            id: newId,
            pageId: context.activePage,
            isSelected: true,
            type: "shape",
            ...rectangle,
          },
        ]);
      } else if (context.cursorSelector === context.toolsName.board) {
        const newId = crypto.randomUUID();
        context.setBoards((prev) => [
          ...prev,
          {
            id: newId,
            pageId: context.activePage,
            childrenId: [],
            isSelected: true,
            type: "board",
            ...rectangle,
          },
        ]);
      }

      setPreview(null);

      this.isDragging = false;
      this.hasMoved = false;
      this.startPos = null;
      setCursorSelector("selector");
    },

    onPointerCancel(event, context) {
      if (!this.isDragging) return;

      context.setPreview(null);

      this.isDragging = false;
      this.hasMoved = false;
      this.startPos = null;
    },
  };
}
