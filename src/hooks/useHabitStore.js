import { useState, useCallback } from 'react';
import {
  getSpaces,
  createSpace as storeCreateSpace,
  addTasksToSpace as storeAddTasks,
  updateCompletion as storeUpdateCompletion,
  deleteSpace as storeDeleteSpace,
  deleteTask as storeDeleteTask,
} from '../utils/habitStore';

/**
 * Central React hook that exposes reactive habit store state.
 * Every mutation immediately syncs to localStorage via the store utilities
 * and updates React state so the UI re-renders automatically.
 */
export function useHabitStore() {
  const [spaces, setSpaces] = useState(() => getSpaces());

  const refresh = useCallback(() => {
    setSpaces(getSpaces());
  }, []);

  const createSpace = useCallback((name, duration, taskNames, startDate) => {
    const space = storeCreateSpace(name, duration, taskNames, startDate);
    refresh();
    return space;
  }, [refresh]);

  const addTasksToSpace = useCallback((spaceId, taskNames) => {
    storeAddTasks(spaceId, taskNames);
    refresh();
  }, [refresh]);

  const toggleCompletion = useCallback((spaceId, taskId, date, currentValue) => {
    storeUpdateCompletion(spaceId, taskId, date, !currentValue);
    refresh();
  }, [refresh]);

  const deleteSpace = useCallback((spaceId) => {
    storeDeleteSpace(spaceId);
    refresh();
  }, [refresh]);

  const deleteTask = useCallback((spaceId, taskId) => {
    storeDeleteTask(spaceId, taskId);
    refresh();
  }, [refresh]);

  const getSpace = useCallback((id) => {
    return spaces.find((s) => s.id === id) ?? null;
  }, [spaces]);

  return {
    spaces,
    getSpace,
    createSpace,
    addTasksToSpace,
    toggleCompletion,
    deleteSpace,
    deleteTask,
  };
}
