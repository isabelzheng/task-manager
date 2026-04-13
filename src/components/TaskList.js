// COMPONENT: TaskList
// PURPOSE: Renders the filtered task list
// TYPE: Server 
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="text-gray-400 p-4">No tasks yet!</p>;
  }
  return (
    <ul className = "divide-y">
      {tasks.map(
        (
          task, // key on the outermost element
        ) => (
          <li key={task.id}>
            <TaskCard
              title={task.title}
              done={task.done}
              id={task.id}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          </li>
        ),
      )}
    </ul>
  );
}
