// COMPONENT: TaskStats
// PURPOSE: Shows users how many tasks have been created and of which are active or completed 
// TYPE: Client 
"use client";

export default function TaskStats({
  total = 0,
  completed = 0,
  active = 0,
  onClearCompleted,
}) {

  return (
    <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded">
      <div className="flex gap-4 text-sm">
        <div>
          <span className="text-gray-600">Total: </span>
          <span className="font-bold text-gray-700">{total}</span>
        </div>
        <div>
          <span className="text-gray-600">Active: </span>
          <span className="font-bold text-blue-700">{active}</span>
        </div>
        <div>
          <span className="text-gray-600">Completed: </span>
          <span className="font-bold text-green-700">{completed}</span>
        </div>
      </div>
      {completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}
