import Column from "../components/Column";
import ActivityLog from "../components/ActivityLog";
import TaskForm from "../components/TaskForm";
import { useAuthStore } from "../store/authStore";
import { useTaskStore } from "../store/taskStore";
import "./Board.css";

export default function Board(){
  const logout=useAuthStore(s=>s.logout);
  const reset=useTaskStore(s=>s.reset);

  return(
    <div className="board-container">
      <div className="board-header">
        <h2>Task Board</h2>
        <div className="board-actions">
          <button className="btn btn-logout" onClick={logout}>Logout</button>
          <button className="btn btn-reset" onClick={()=>confirm("Reset?") && reset()}>
            Reset Board
          </button>
        </div>
      </div>

      <TaskForm/>

      <div className="columns-container">
        <Column status="todo"/>
        <Column status="doing"/>
        <Column status="done"/>
      </div>

      <ActivityLog/>
    </div>
  );
}
