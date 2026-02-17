import { useState } from "react";
import { useTaskStore } from "../store/taskStore";
import "./TaskForm.css";

export default function TaskForm(){
  const add=useTaskStore(s=>s.addTask);
  const [title,setTitle]=useState("");
  const [priority,setPriority]=useState("Medium");

  const submit=()=>{
    if(!title) return alert("Title required");
    add(title,priority);
    setTitle("");
  };

  return(
    <div className="task-form">
      <input placeholder="Task title"
        value={title}
        onChange={e=>setTitle(e.target.value)} />
      <select value={priority} onChange={e=>setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button className="btn-add" onClick={submit}>Add</button>
    </div>
  );
}
