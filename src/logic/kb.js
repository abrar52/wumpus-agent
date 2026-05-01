export class KB {
  constructor() {
    this.facts = [];
  }

  tell(sentence) {
    this.facts.push(sentence);
  }

  ask(query) {
    return this.facts.includes(query);
  }
}