// Step 1
import TaskCard from '@/components/TaskCard';
import TaskList from '@/components/TaskList';

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
      <TaskCard title="Buy milk"    done={false} />
      <TaskCard title="Write tests" done={true}  />
      <TaskCard title="Ship it"     done={false} />
    </main>
  );
}

// Step 2
const task = [
  { id: 1, title: 'Buy groceries', done: false },
  { id: 2, title: 'Finish project', done: true },
  { id: 3, title: 'Call doctor', done: false }
];

