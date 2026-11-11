export const TIMER_MODES = {
  FOCUS: { label: "Focus", seconds: 25 * 60 },
  BREAK: { label: "Break", seconds: 5 * 60 },
};

export function durationFor(modeKey) {
  return TIMER_MODES[modeKey].seconds;
}

export function formatClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
