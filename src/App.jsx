import { useState, useEffect } from "react";
import Grid from "./components/Grid";
import Dashboard from "./components/Dashboard";
import { Agent } from "./logic/agent";

function createGrid(size) {
  let grid = Array(size)
    .fill()
    .map(() =>
      Array(size).fill({
        safe: false,
        danger: false,
        breeze: false,
        stench: false,
        agent: false,
      })
    );

  // Random hazards
  grid[2][2] = { ...grid[2][2], danger: true };
  grid[1][2] = { ...grid[1][2], breeze: true };

  return grid;
}

export default function App() {
  const size = 4;
  const [grid, setGrid] = useState(createGrid(size));
  const [agent] = useState(new Agent(size));
  const [percepts, setPercepts] = useState([]);

  useEffect(() => {
    let interval = setInterval(() => {
      let newGrid = [...grid];

      agent.move(newGrid);

      newGrid = newGrid.map(row =>
        row.map(cell => ({ ...cell, agent: false }))
      );

      newGrid[agent.x][agent.y].agent = true;

      let p = agent.perceive(newGrid[agent.x][agent.y]);
      setPercepts(p);

      setGrid(newGrid);
    }, 1000);

    return () => clearInterval(interval);
  }, [grid]);

  return (
    <div>
      <h1>Wumpus World Agent</h1>
      <Grid grid={grid} />
      <Dashboard steps={agent.steps} percepts={percepts} />
    </div>
  );
}