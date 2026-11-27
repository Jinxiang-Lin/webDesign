import { useState } from "react";
import Pages from "./pages";

function LayersPanel({ setActivePage }) {
  const [pages, setPages] = useState([]); //id, name, objects[]
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <details
        open={isOpen}
        onToggle={(event) => {
          setIsOpen(event.currentTarget.open);
        }}
      >
        <Pages
          setIsOpen={setIsOpen}
          setPages={setPages}
          pages={pages}
          setActivePage={setActivePage}
        />
      </details>
    </div>
  );
}

export default LayersPanel;
