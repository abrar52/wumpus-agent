import Cell from "./Cell";

export default function Grid({ grid }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${grid.length}, 60px)` }}>
      {grid.map((row, i) =>
        row.map((cell, j) => (
          <Cell key={`${i}-${j}`} data={cell} />
        ))
      )}
    </div>
  );
}