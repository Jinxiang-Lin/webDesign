import { RxCursorArrow } from "react-icons/rx";
import { LuRectangleHorizontal } from "react-icons/lu";
import { AiOutlineBorderlessTable } from "react-icons/ai";
import { RiTextSnippet } from "react-icons/ri";

import styles from "../components.module.css";

const toolItems = [
  {
    id: "selector",
    label: "Pointer",
    icon: RxCursorArrow,
    shortcut: "V",
  },
  {
    id: "board",
    label: "Board",
    icon: AiOutlineBorderlessTable,
    shortcut: "B",
  },
  {
    id: "rectangle",
    label: "Rectangle",
    icon: LuRectangleHorizontal,
    shortcut: "R",
  },
  {
    id: "text",
    label: "Text",
    icon: RiTextSnippet,
    shortcut: "T",
  },
];

function ToolSelector({ cursorSelector, setCursorSelector }) {
  return (
    <div
      className={styles.toolSelector}
      onPointerDown={(event) => event.stopPropagation()}
    >
      {toolItems.map((tool) => {
        const Icon = tool.icon;

        return (
          <button
            key={tool.id}
            type="button"
            title={`${tool.label} (${tool.shortcut})`}
            aria-label={tool.label}
            aria-pressed={cursorSelector === tool.id}
            className={`${styles.icons} ${
              cursorSelector === tool.id ? styles.activeTool : ""
            }`}
            onClick={() => setCursorSelector(tool.id)}
          >
            <Icon />
          </button>
        );
      })}
    </div>
  );
}

export default ToolSelector;
