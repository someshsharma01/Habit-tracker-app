import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'habit_tracker_spaces';

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Generate an array of ISO date strings starting from startDate for `duration` days.
 */
export function generateDateRange(startDate, duration) {
  const dates = [];
  const start = new Date(startDate);
  for (let i = 0; i < duration; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

// ─── Storage I/O ──────────────────────────────────────────────────────────────

export function getSpaces() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSpaces(spaces) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(spaces));
}

// ─── CRUD Operations ─────────────────────────────────────────────────────────

/**
 * Create a new tracker space.
 * @param {string} name - Space name
 * @param {number} duration - 15 | 30 | 45
 * @param {string[]} taskNames - Initial batch of task names
 * @param {string} startDate - ISO date string (YYYY-MM-DD), defaults to today
 */
export function createSpace(name, duration, taskNames = [], startDate = null) {
  const today = startDate ?? new Date().toISOString().split('T')[0];
  const space = {
    id: uuidv4(),
    name,
    startDate: today,
    duration,
    tasks: taskNames
      .filter((t) => t.trim() !== '')
      .map((t) => ({
        id: uuidv4(),
        name: t.trim(),
        completions: {},
      })),
  };
  const spaces = getSpaces();
  spaces.push(space);
  saveSpaces(spaces);
  return space;
}

/**
 * Add multiple tasks to an existing space (batch add).
 */
export function addTasksToSpace(spaceId, taskNames) {
  const spaces = getSpaces();
  const idx = spaces.findIndex((s) => s.id === spaceId);
  if (idx === -1) return null;
  const newTasks = taskNames
    .filter((t) => t.trim() !== '')
    .map((t) => ({ id: uuidv4(), name: t.trim(), completions: {} }));
  spaces[idx].tasks = [...spaces[idx].tasks, ...newTasks];
  saveSpaces(spaces);
  return spaces[idx];
}

/**
 * Toggle / set a completion for a specific task on a specific date.
 */
export function updateCompletion(spaceId, taskId, date, value) {
  const spaces = getSpaces();
  const space = spaces.find((s) => s.id === spaceId);
  if (!space) return null;
  const task = space.tasks.find((t) => t.id === taskId);
  if (!task) return null;
  task.completions[date] = value;
  saveSpaces(spaces);
  return space;
}

/**
 * Delete a space by id.
 */
export function deleteSpace(spaceId) {
  const spaces = getSpaces().filter((s) => s.id !== spaceId);
  saveSpaces(spaces);
}

/**
 * Delete a task from a space.
 */
export function deleteTask(spaceId, taskId) {
  const spaces = getSpaces();
  const space = spaces.find((s) => s.id === spaceId);
  if (!space) return null;
  space.tasks = space.tasks.filter((t) => t.id !== taskId);
  saveSpaces(spaces);
  return space;
}

// ─── Analytics ───────────────────────────────────────────────────────────────

/**
 * Compute overall completion % for a space (across all tasks & dates).
 */
export function spaceCompletionPercent(space) {
  const dates = generateDateRange(space.startDate, space.duration);
  const today = new Date().toISOString().split('T')[0];
  // Only count past + today dates
  const relevantDates = dates.filter((d) => d <= today);
  if (relevantDates.length === 0 || space.tasks.length === 0) return 0;
  let total = 0;
  let done = 0;
  for (const task of space.tasks) {
    for (const d of relevantDates) {
      total++;
      if (task.completions[d]) done++;
    }
  }
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

/**
 * Return per-day completion % array for the progress chart.
 * Each entry: { date, percent }
 */
export function dailyCompletionSeries(space) {
  const dates = generateDateRange(space.startDate, space.duration);
  const today = new Date().toISOString().split('T')[0];
  return dates
    .filter((d) => d <= today)
    .map((date) => {
      const done = space.tasks.filter((t) => t.completions[date]).length;
      const percent =
        space.tasks.length === 0
          ? 0
          : Math.round((done / space.tasks.length) * 100);
      return { date, percent };
    });
}

/**
 * Per-task completion % for progress bars.
 */
export function taskCompletionPercents(space) {
  const dates = generateDateRange(space.startDate, space.duration);
  const today = new Date().toISOString().split('T')[0];
  const relevantDates = dates.filter((d) => d <= today);
  return space.tasks.map((task) => {
    const done = relevantDates.filter((d) => task.completions[d]).length;
    return {
      id: task.id,
      name: task.name,
      percent:
        relevantDates.length === 0
          ? 0
          : Math.round((done / relevantDates.length) * 100),
    };
  });
}
