// Step 1
export default function TaskCard({ title, done }) {
  return (
    <div className="flex items-center gap-2 p-3 border-b">
      <span
        className={done ? 'line-through text-gray-400' : 'text-gray-900'}
      >
        {title}                       {/* {} escapes into JS */}
      </span>
      {done && <span className="text-green-600 text-xs font-bold">Done</span>}
    </div>
  );
}

// Step 2

// Conditional Rendering

// 1. Ternary — two branches
{isLoading ? <Spinner /> : <TaskList />}

// 2. Short-circuit — show or nothing
{hasError && <ErrorBanner message={error} />}

// 3. Early return — complex logic or guards
export default function TaskCard({ task }) {
  if (!task) return null;
  if (task.archived) return <ArchivedBadge />;
  return <div className="p-2">{task.title}</div>;
}

import TaskCard from './TaskCard';


// List Rendering 

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="text-gray-400 p-4">No tasks yet!</p>;
  }
  return (
    <ul className="divide-y">
      {tasks.map((task) => (          // key on the outermost element
        <li key={task.id}>
          <TaskCard title={task.title} done={task.done} />
        </li>
      ))}
    </ul>
  );
}

// Step 3

// For Interactivity 

'use client';

import TaskList from './TaskList';

export default function TaskBoard() {
  const tasks = [{ id: 't1', title: 'Buy milk', done: false }];

  function handleToggle(id) {
    console.log('Toggle task', id);  // wired to state in Section 4
  }

  return <TaskList tasks={tasks} onToggle={handleToggle} />;
}

// For Receiving Data and Callback

'use client';

export default function TaskCard({ title, done, id, onToggle }) {
  return (
    <div className="flex items-center justify-between p-3 border-b">
      <span className={done ? 'line-through text-gray-400' : ''}>
        {title}
      </span>
      <button
        className="text-sm text-green-700 hover:underline"
        onClick={() => onToggle(id)}
      >Toggle</button>
    </div>
  );
}

// Step 4
'use client';

import { useState } from 'react';
import TaskList from './TaskList';

export default function TaskBoard() {
  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Buy milk',    done: false },
    { id: 't2', title: 'Write tests', done: false },
  ]);
  
  function handleToggle(id) {
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  }

  function handleDelete(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div className="max-w-lg mx-auto p-6">
      <p className="text-sm text-gray-500 mb-4">
        {completedCount} of {tasks.length} complete
      </p>
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}

