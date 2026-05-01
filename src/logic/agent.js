import { KB } from "./kb";
import { resolve } from "./resolution";

export class Agent {
  constructor(size) {
    this.size = size;
    this.kb = new KB();
    this.x = 0;
    this.y = 0;
    this.steps = 0;
  }

  perceive(cell) {
    let percepts = [];

    if (cell.breeze) {
      percepts.push("Breeze");
      this.kb.tell(`PitNearby_${this.x}_${this.y}`);
    }

    if (cell.stench) {
      percepts.push("Stench");
      this.kb.tell(`WumpusNearby_${this.x}_${this.y}`);
    }

    return percepts;
  }

  isSafe(x, y) {
    return !resolve(this.kb, `Danger_${x}_${y}`);
  }

  move(grid) {
    const moves = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ];

    for (let [dx, dy] of moves) {
      let nx = this.x + dx;
      let ny = this.y + dy;

      if (nx >= 0 && ny >= 0 && nx < this.size && ny < this.size) {
        if (this.isSafe(nx, ny)) {
          this.x = nx;
          this.y = ny;
          this.steps++;
          return;
        }
      }
    }
  }
}