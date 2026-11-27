function Pages({ setIsOpen, setPages, pages, setActivePage }) {
  const handleAddPage = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const newId = crypto.randomUUID();
    setPages((prev) => [
      ...prev,
      {
        id: newId,
        name: `Page ${prev.length + 1}`,
        objects: [],
      },
    ]);
    setActivePage(newId);
    setIsOpen(true);
  };
  const handleActivePage = (page) => {
    setActivePage(page.id);
  };

  return (
    <>
      <summary>
        <span>PAGES</span>
        <button onClick={handleAddPage}>+</button>
      </summary>

      <div>
        {pages.map((page, index) => (
          <button key={page.id} onClick={() => handleActivePage(page)}>
            {page.name}
          </button>
        ))}
      </div>
    </>
  );
}
export default Pages;
