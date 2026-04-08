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
