import { useTaskStore, Task } from "../store/taskStore";
import "./TaskCard.css";

export default function TaskCard({task}:{task:Task}){
  const move=useTaskStore(s=>s.moveTask);
  const del=useTaskStore(s=>s.deleteTask);

  return(
    <div className="task-card">
      <h4 className="task-card-title">{task.title}</h4>
      <span className={`task-card-priority priority-${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>

      <div className="task-card-actions">
        <button className="btn-doing" onClick={()=>move(task.id,"doing")}>Doing</button>
        <button className="btn-done" onClick={()=>move(task.id,"done")}>Done</button>
        <button className="btn-delete" onClick={()=>del(task.id)}>Delete</button>
      </div>
    </div>
  );
}
