export default function CustomShape({ x, y, width, height }) {
  return (
    <svg
      width={width}
      height={height}
      style={{
        position: "absolute",
        left: x,
        top: y,
        overflow: "visible",
      }}
      viewBox={`0 0 ${width} ${height}`}
    >
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill="none"
        stroke="red"
        strokeWidth="2"
      />
    </svg>
  );
}
