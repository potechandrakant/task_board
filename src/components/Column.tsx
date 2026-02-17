import { useTaskStore } from "../store/taskStore";
import TaskCard from "./TaskCard";
import "./Column.css";

export default function Column({ status }: { status: any }) {

  const tasks = useTaskStore((s) => s.tasks);

  const filteredTasks = tasks.filter(
    (t) => t.status === status
  );

  return (
    <div className={`column ${status}`}>
      <h3>{status.toUpperCase()}</h3>

      <div className="column-tasks">
        {filteredTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
