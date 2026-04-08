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

// Step 5
'use client';

import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');

  function handleSubmit(e) {
    e.preventDefault();            // prevent page reload
    if (!title.trim()) return;    // guard: reject blank submissions
    onAdd(title.trim());
    setTitle('');                 // reset field
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={title}                   {/* controlled: value from state */}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task..."
        className="flex-1 border rounded px-3 py-2 text-sm"
      />
      <button
        type="submit"
        className="bg-green-700 text-white px-4 py-2 rounded text-sm hover:bg-green-800"
      >Add</button>
    </form>
  );
}

// Step 6
'use client';

import { useState, useEffect } from 'react';

export default function TaskBoard() {
  // Lazy initializer — reads localStorage ONCE on mount
  // Guard typeof window: Next.js SSR has no window object
  const [tasks, setTasks] = useState(() => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // Write to localStorage whenever tasks changes
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);         // dependency array — re-runs when tasks changes

  // Update browser tab title with active task count
  useEffect(() => {
    const active = tasks.filter((t) => !t.done).length;
    document.title = `${active} tasks remaining`;
    return () => { document.title = 'Task Manager'; }; // cleanup
  }, [tasks]);

  // ...
}

// Step 7 
'use client';

import { useState, useEffect } from 'react';
import TaskStats   from './TaskStats';
import AddTaskForm from './AddTaskForm';
import TaskList    from './TaskList';

export default function TaskBoard() {
  const [tasks,  setTasks]  = useState([]);
  const [filter, setFilter] = useState('all');

  // Persist to localStorage ...

  const completed = tasks.filter((t) => t.done).length;
  const active    = tasks.length - completed;
  const visible   =
    filter === 'all'    ? tasks :
    filter === 'done'   ? tasks.filter((t) => t.done) :
                           tasks.filter((t) => !t.done);

  function handleAdd(title) {
    setTasks([...tasks, { id: crypto.randomUUID(), title, done: false }]);
  }
  function handleToggle(id) {
    setTasks(tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t));
  }
  function handleDelete(id)  { setTasks(tasks.filter((t) => t.id !== id)); }
  function handleClearDone() { setTasks(tasks.filter((t) => !t.done)); }

  return (
    <div className="max-w-lg mx-auto p-6">
      <TaskStats                       {/* sibling 1: reads counts */}
        total={tasks.length} completed={completed} active={active}
        onClearCompleted={handleClearDone}
      />
      <AddTaskForm onAdd={handleAdd} />
      <div className="flex gap-2 mb-4">
        {['all', 'active', 'done'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-sm
              ${filter === f ? 'bg-green-700 text-white' : 'border'}`}
          >{f}</button>
        ))}
      </div>
      <TaskList                        {/* sibling 2: reads + updates */}
        tasks={visible}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

