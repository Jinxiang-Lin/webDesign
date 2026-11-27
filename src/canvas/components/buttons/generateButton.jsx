function GenerateButtons({ boards, shapes }) {
  const data = {
    boards: boards,
    shapes: shapes,
  };
  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3001/api/pages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };
  return (
    <div>
      <button onClick={handleClick}>Generate</button>
    </div>
  );
}
export default GenerateButtons;
