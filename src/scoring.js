// Pure scoring helpers: meter clamping, reply bands, verdict tiers.
// No DOM access here.

export const METER_MIN = 0;
export const METER_MAX = 100;

export function clamp(value) {
  return Math.max(METER_MIN, Math.min(METER_MAX, value));
}

/**
 * Which reply band the meter is in.
 * bands = { mid: 30, high: 60 } -> low below 30, mid 30-59, high 60+.
 */
export function bandFor(meter, bands = { mid: 30, high: 60 }) {
  if (meter >= bands.high) return 'high';
  if (meter >= bands.mid) return 'mid';
  return 'low';
}

/** Highest tier whose `min` the meter reaches. */
export function tierFor(meter, tiers) {
  const sorted = [...tiers].sort((a, b) => b.min - a.min);
  return sorted.find(t => meter >= t.min) ?? sorted[sorted.length - 1];
}

/**
 * Lines can be written as a plain array (same for everyone) or as
 * { "low": [...], "mid": [...], "high": [...], "any": [...] }.
 * Falls back to "any", then the nearest band, so a partly-written
 * variant set still plays.
 */
export function pickLines(lines, band) {
  if (!lines) return [];
  if (Array.isArray(lines)) return lines;
  if (typeof lines === 'string') return [lines];
  const fallback = {
    low: ['low', 'any', 'mid', 'high'],
    mid: ['mid', 'any', 'low', 'high'],
    high: ['high', 'any', 'mid', 'low'],
  }[band] ?? ['any', 'low', 'mid', 'high'];
  for (const key of fallback) {
    if (Array.isArray(lines[key])) return lines[key];
  }
  return [];
}
