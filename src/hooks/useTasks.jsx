import { useState, useEffect } from "react";

export default function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks") || "[]");
    } catch { return []; }
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks(prev => [{ id: Date.now(), text: text.trim(), done: false }, ...prev]);
  };

  const toggleTask = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const deleteTask = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const clearCompleted = () =>
    setTasks(prev => prev.filter(t => !t.done));

  const filtered = tasks.filter(t =>
    filter === "All" ? true : filter === "Completed" ? t.done : !t.done
  );

  const completedCount = tasks.filter(t => t.done).length;

  return { tasks, filtered, filter, setFilter, addTask, toggleTask, deleteTask, clearCompleted, completedCount };
}