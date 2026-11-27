function PropertiesPanel({ boards, shapes }) {
  const foundedObj =
    boards.find((b) => b.isSelected) || shapes.find((s) => s.isSelected);

  if (!foundedObj) return null;

  return (
    <div>
      {Object.entries(foundedObj).map(([key, value]) => (
        <div key={key}>
          <strong>{key}:</strong> {String(value)}
        </div>
      ))}
    </div>
  );
}
export default PropertiesPanel;
