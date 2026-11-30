import { createContext, useEffect, useRef, useState } from 'react';

/** @typedef {{ id: string, title: string, completed: boolean }} Task */
/** @typedef {{ tasks: Task[], loading: boolean, addTask: (title: string) => boolean, toggleTask: (id: string) => void, deleteTask: (id: string) => void }} TaskContextValue */

export const TaskContext = createContext(/** @type {TaskContextValue} */ ({
  tasks: [], loading: false, addTask: () => false, toggleTask: () => {}, deleteTask: () => {},
}));

/** @param {{ children: import('react').ReactNode }} props */
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(/** @type {Task[]} */ ([]));
  const [loading, setLoading] = useState(false);
  const saving = useRef(false);
  const nextId = useRef(0);
  const saveTimer = useRef(/** @type {ReturnType<typeof setTimeout> | null} */ (null));

  useEffect(() => () => {
    if (saveTimer.current !== null) clearTimeout(saveTimer.current);
  }, []);

  /** @param {string} title */
  function addTask(title) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle || saving.current) return false;

    // A ref blocks rapid duplicate taps before the loading state renders.
    saving.current = true;
    setLoading(true);
    saveTimer.current = setTimeout(() => {
      const task = { id: String(++nextId.current), title: trimmedTitle, completed: false };
      // Functional updates preserve edits made on either tab during the delay.
      setTasks((currentTasks) => [...currentTasks, task]);
      setLoading(false);
      saving.current = false;
      saveTimer.current = null;
    }, 1000);
    return true;
  }

  /** @param {string} id */
  function toggleTask(id) {
    setTasks((currentTasks) => currentTasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task));
  }

  /** @param {string} id */
  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    <TaskContext.Provider value={{ tasks, loading, addTask, toggleTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}
