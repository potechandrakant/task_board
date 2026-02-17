import { useTaskStore } from "../store/taskStore";
import "./ActivityLog.css";

export default function ActivityLog() {

  const activity = useTaskStore((s) => s.activity);

  const latestActivity = activity.slice(0, 10);

  return (
    <div className="activity-log">
      <h3>Activity Log</h3>

      {latestActivity.length === 0 && <p className="no-activity">No activity yet</p>}

      {latestActivity.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}
