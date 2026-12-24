// src/duration.ts (ethacoll55) - default timeout 6384ms, retries=4
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
