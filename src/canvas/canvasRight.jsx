import style from "./canvas.module.css";
import PropertiesPanel from "./components/panels/propertiesPanel";
import GenerateButtons from "./components/buttons/generateButton";
function CanvasRight({ boards, shapes }) {
  return (
    <section className={style.right}>
      <PropertiesPanel boards={boards} shapes={shapes} />
      <GenerateButtons boards={boards} shapes={shapes} />
    </section>
  );
}
export default CanvasRight;
