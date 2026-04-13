// COMPONENT: TaskCard
// PURPOSE: Single task row where users can toggle and delete tasks
// TYPE: Client 

"use client";
// PROPS:
//  title: name of the task typed by the user
//  done: boolean that signals completion of task if true
//  id: special task identifier for each task
//  onToggle: marks task as complete when interacted with
//  onDelete: deletes task when interacted with 

export default function TaskCard({ title, done, id, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-3 border-b">
      <span className={done ? "line-through text-gray-400" : ""}>{title}</span>
      <div className="flex gap-2">
        <button
          className="text-sm text-green-700 hover:underline"
          onClick={() => onToggle?.(id)}
        >
          Toggle
        </button>
        <button
          className="text-sm text-red-700 hover:underline"
          onClick={() => onDelete?.(id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
