// Custom module for managing calculation history (in-memory array)

let historyArray = []; // Private storage for history

export function addToHistory(a, operator, b, result) {
  const entry = `${a} ${operator} ${b} = ${result}`;
  historyArray.push(entry);
}

export function getHistory() {
  return [...historyArray]; // Return a copy to avoid external mutation
}

export function clearHistory() {
  historyArray = [];
}

