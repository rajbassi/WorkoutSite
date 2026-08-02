const STORAGE_KEY = 'pulse-workout-logs-v1';

/**
 * @typedef {Object} WorkoutLog
 * @property {string} id
 * @property {string} exerciseId
 * @property {string} exerciseName
 * @property {string} bodyPart
 * @property {number} reps
 * @property {number} weight
 * @property {string} timestamp ISO string
 */

/** @returns {WorkoutLog[]} */
export function getLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** @param {WorkoutLog[]} logs */
function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

/**
 * @param {Omit<WorkoutLog, 'id' | 'timestamp'> & { timestamp?: string }} entry
 * @returns {WorkoutLog}
 */
export function addLog(entry) {
  const log = {
    id: crypto.randomUUID ? crypto.randomUUID() : `log-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    timestamp: entry.timestamp ?? new Date().toISOString(),
    exerciseId: entry.exerciseId,
    exerciseName: entry.exerciseName,
    bodyPart: entry.bodyPart,
    reps: entry.reps,
    weight: entry.weight,
  };

  const logs = getLogs();
  logs.unshift(log);
  saveLogs(logs);
  return log;
}

/** @param {string} id */
export function deleteLog(id) {
  const logs = getLogs().filter((log) => log.id !== id);
  saveLogs(logs);
}

export function clearLogs() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * @param {string} exerciseId
 * @returns {WorkoutLog[]}
 */
export function getLogsForExercise(exerciseId) {
  return getLogs().filter((log) => log.exerciseId === exerciseId);
}
