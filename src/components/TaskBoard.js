// COMPONENT: TaskBoard
// PURPOSE: Owns all the states
// TYPE: Client 

"use client";

import { useState, useEffect } from "react";
import TaskStats from "./TaskStats";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, hasLoaded]);

  const completed = tasks.filter((t) => t.done).length;
  const active = tasks.length - completed;
  const visible =
    filter === "all"
      ? tasks
      : filter === "done"
        ? tasks.filter((t) => t.done)
        : tasks.filter((t) => !t.done);

  function handleToggle(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }
  function handleDelete(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }
  function handleAdd(title) {
    setTasks([...tasks, { id: crypto.randomUUID(), title, done: false }]);
  }
  function handleClearDone() {
    setTasks(tasks.filter((t) => !t.done));
  }

  useEffect(() => {
    const active = tasks.filter((t) => !t.done).length;
    document.title = `${active} tasks remaining`;
    return () => {
      document.title = "Task Manager";
    }; // cleanup
  }, [tasks]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <TaskStats
        total={tasks.length}
        completed={completed}
        active={active}
        onClearCompleted={handleClearDone}
      />
      <div className="grid gap-6 md:grid-cols-[240px_1fr] mt-6">
        {/* layout decision: sidebar filters with task list content */}
        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[.18em] text-slate-600">
            Filters
          </h2>
          <div className="space-y-3">
            {["all", "active", "done"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`w-full rounded px-3 py-2 text-sm text-left transition ${filter === f ? "bg-blue-700 text-white" : "border bg-white text-slate-700 hover:bg-slate-100"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </aside>

        <main>
          <AddTaskForm onAdd={handleAdd} />
          <TaskList
            tasks={visible}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        </main>
      </div>
    </div>
  );
}
