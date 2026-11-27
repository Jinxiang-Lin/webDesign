import { createShape } from "./shapes";
import { selector } from "./selector";
export const toolsName = {
  selector: "selector",
  board: "board",
  rectangle: "rectangle",
  text: "text",
};
export const tools = {
  selector: selector(),
  board: createShape(),
  rectangle: createShape(),
  text: {
    cursor: "crosshair",

    onPointerDown(event, context) {
      console.log("Drawing");
    },

    onPointerMove(event, context) {},

    onPointerUp(event, context) {},
  },
};
