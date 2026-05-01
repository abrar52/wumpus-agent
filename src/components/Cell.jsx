export default function Cell({ data }) {
  let color = "lightgray";

  if (data.safe) color = "lightgreen";
  if (data.danger) color = "red";

  return (
    <div
      style={{
        width: 60,
        height: 60,
        border: "1px solid black",
        backgroundColor: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {data.agent ? "🤖" : ""}
    </div>
  );
}