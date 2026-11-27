export function selector() {
  const mySelector = {
    cursor: "default",
    startPos: null,
    isDragging: false,

    isDraggingObj: false,
    draggedObjId: null,
    objStartPos: null,
    draggedObjType: "",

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

      const position = this.getWorldPosition(event, context);

      const objElement = event.target.closest("[data-object-id]");
      const objId = objElement?.dataset.objectId;

      // Clicked an object
      if (objId) {
        context.selectObject(objId);

        const shape = context.shapes.find((s) => s.id === objId);
        const board = context.boards.find((b) => b.id === objId);

        const selectedObj = shape || board;

        if (!selectedObj) return;

        this.isDraggingObj = true;
        this.draggedObjId = objId;
        this.draggedObjType = shape ? "shape" : "board";

        this.startPos = position;

        this.objStartPos = {
          x: selectedObj.x,
          y: selectedObj.y,
        };

        return;
      }

      // Clicked empty space
      context.deselectAll();

      this.isDragging = true;
      this.startPos = position;
    },

    onPointerMove(event, context) {
      const position = this.getWorldPosition(event, context);

      // Dragging an object
      if (this.isDraggingObj) {
        const position = this.getWorldPosition(event, context);

        const dx = position.x - this.startPos.x;
        const dy = position.y - this.startPos.y;

        const setter =
          this.draggedObjType === "shape"
            ? context.setShapes
            : context.setBoards;

        setter((prev) =>
          prev.map((obj) =>
            obj.id === this.draggedObjId
              ? {
                  ...obj,
                  x: this.objStartPos.x + dx,
                  y: this.objStartPos.y + dy,
                }
              : obj,
          ),
        );

        return;
      }

      // Selection rectangle
      if (!this.isDragging) return;

      const selectionRect = {
        x: Math.min(this.startPos.x, position.x),
        y: Math.min(this.startPos.y, position.y),
        width: Math.abs(position.x - this.startPos.x),
        height: Math.abs(position.y - this.startPos.y),
      };

      context.setPreview(selectionRect);

      context.setShapes((prev) =>
        prev.map((obj) => {
          if (obj.pageId !== context.activePage) return obj;

          const isOverlapping =
            selectionRect.x < obj.x + obj.width &&
            selectionRect.x + selectionRect.width > obj.x &&
            selectionRect.y < obj.y + obj.height &&
            selectionRect.y + selectionRect.height > obj.y;

          return {
            ...obj,
            isSelected: isOverlapping,
          };
        }),
      );
    },

    onPointerUp(event, context) {
      this.isDraggingObj = false;
      this.draggedObjId = null;
      this.objStartPos = null;

      if (this.isDragging) {
        context.setPreview(null);
      }

      this.startPos = null;
      this.isDragging = false;
    },

    onPointerCancel(event, context) {
      if (this.isDragging) {
        context.setPreview(null);
      }

      this.isDragging = false;
      this.isDraggingObj = false;
      this.draggedObjId = null;
      this.objStartPos = null;
      this.startPos = null;
    },
  };

  return mySelector;
}
