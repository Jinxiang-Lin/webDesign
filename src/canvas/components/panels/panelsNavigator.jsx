import { useState } from "react";
import LayersPanel from "./layerPanel";
import AssetsPanel from "./assetsPanel";
import styles from "../components.module.css";
function PanelsNavigator({ setActivePage }) {
  const [activePanel, setActivePanel] = useState("layers");

  const currentContent = () => {
    if (activePanel === "layers")
      return <LayersPanel setActivePage={setActivePage} />;
    else if (activePanel === "assets") return <AssetsPanel />;
  };
  return (
    <div>
      <nav className={styles.navigator}>
        <button
          onClick={() => setActivePanel("layers")}
          className={activePanel === "layers" ? styles.active : ""}
        >
          LAYERS
        </button>

        <button
          onClick={() => setActivePanel("assets")}
          className={activePanel === "assets" ? styles.active : ""}
        >
          ASSETS
        </button>
      </nav>

      <div className="panel">{currentContent()}</div>
    </div>
  );
}

export default PanelsNavigator;
