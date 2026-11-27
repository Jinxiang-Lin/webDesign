export function createCameraController() {
  let isDragging = false;
  let lastMouse = { x: 0, y: 0 };

  return {
    cursor: "grab",

    onPointerDown(event, context) {
      if (event.button !== 0) return;

      event.preventDefault();

      event.currentTarget.setPointerCapture(event.pointerId);

      isDragging = true;

      lastMouse = {
        x: event.clientX,
        y: event.clientY,
      };
    },

    onPointerMove(event, context) {
      if (!isDragging) return;

      const dx = event.clientX - lastMouse.x;
      const dy = event.clientY - lastMouse.y;

      context.setCamera((prev) => ({
        ...prev,
        x: prev.x - dx / prev.zoom,
        y: prev.y - dy / prev.zoom,
      }));

      lastMouse = {
        x: event.clientX,
        y: event.clientY,
      };
    },

    onPointerUp() {
      isDragging = false;
    },

    onPointerCancel() {
      isDragging = false;
    },

    onWheel(event, context) {
      //event.preventDefault();

      const { workAreaRef, setCamera } = context;

      const bounds = workAreaRef.current.getBoundingClientRect();

      const mouseX = event.clientX - bounds.left;
      const mouseY = event.clientY - bounds.top;

      setCamera((prev) => {
        const zoomFactor = Math.exp(-event.deltaY * 0.001);
        const newZoom = Math.min(Math.max(prev.zoom * zoomFactor, 0.1), 5);

        const worldX = prev.x + mouseX / prev.zoom;
        const worldY = prev.y + mouseY / prev.zoom;

        return {
          x: worldX - mouseX / newZoom,
          y: worldY - mouseY / newZoom,
          zoom: newZoom,
        };
      });
    },
  };
}
