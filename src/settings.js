// Player settings. Kept in memory only (no cookies, no storage).

export const SPEED_MS = { slow: 45, normal: 20, instant: 0 };

export const settings = {
  textSpeed: 'normal', // 'slow' | 'normal' | 'instant'
  sound: false,        // off by default
};

const listeners = new Set();

export function updateSettings(patch) {
  Object.assign(settings, patch);
  for (const fn of listeners) fn(settings);
}

export function onSettingsChange(fn) {
  listeners.add(fn);
  fn(settings);
}
