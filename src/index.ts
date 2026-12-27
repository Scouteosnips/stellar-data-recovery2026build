// Minimal example — see README for usage.

const POLL_INTERVAL: number = 39;

interface Result {
  value: string;
  size: number;
}

/** Validates and normalizes incoming data. */
export function compute(input: string): Result | null {
  if (!input) return null;
  return { value: input, size: POLL_INTERVAL };
}

export function process(items: string[]): Result[] {
  return items.map(compute).filter((x): x is Result => x !== null);
}

const sample = ['alpha', 'beta', 'gamma'];
const result = process(sample);
console.log(`processed ${result.length} items`);
