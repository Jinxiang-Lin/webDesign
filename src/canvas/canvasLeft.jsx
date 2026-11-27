import style from "./canvas.module.css";
import PanelsNavigator from "./components/panels/panelsNavigator";
function CanvasLeft({ setActivePage, deselectAll }) {
  return (
    <section
      className={style.left}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) {
          deselectAll();
        }
      }}
    >
      <PanelsNavigator
        setActivePage={setActivePage}
        deselectAll={deselectAll}
      />
    </section>
  );
}
export default CanvasLeft;
