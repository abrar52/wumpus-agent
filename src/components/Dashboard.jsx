export default function Dashboard({ steps, percepts }) {
  return (
    <div>
      <h3>Steps: {steps}</h3>
      <h3>Percepts: {percepts.join(", ")}</h3>
    </div>
  );
}