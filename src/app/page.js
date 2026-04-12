// Step 1
import TaskCard from "@/components/TaskCard";

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
      <TaskCard title="Buy milk" done={false} />
      <TaskCard title="Write tests" done={true} />
      <TaskCard title="Ship it" done={false} />
    </main>
  );
}

// Step 2
import TaskList from "@/components/TaskList";

const List = () => {
  const tasks = [
    { id: 1, title: "Complete project documentation", done: false },
    { id: 2, title: "Review pull requests", done: true },
    { id: 3, title: "Team sync meeting", done: false },
  ];

  return (
    <div className="container">
      <h1>My Tasks</h1>
      <TaskList tasks={tasks} />
    </div>
  );
};
