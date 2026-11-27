export function NewPageForm({ onClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const fromData = new FormData(e.target);
    const width = fromData.get("width");
    console.log(width);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Dimensions </label>
          <input type="text" name="width" placeholder="W" />
          <input type="text" name="height" placeholder="H" />
        </div>
        <button type="submit">Confirm</button>
        <button type="button" onClick={onClose}>
          X
        </button>
      </form>
    </div>
  );
}
