import { create } from "zustand";
import { v4 as uuid } from "uuid";

export type Task = {
  id: string;
  title: string;
  priority: string;
  status: "todo" | "doing" | "done";
  createdAt: string;
};

const loadTasks = (): Task[] => {
  try {
    const data = localStorage.getItem("tasks");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const loadActivity = (): string[] => {
  try {
    const data = localStorage.getItem("activity");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

type Store = {
  tasks: Task[];
  activity: string[];
  addTask: (title: string, priority: string) => void;
  moveTask: (id: string, status: Task["status"]) => void;
  deleteTask: (id: string) => void;
  reset: () => void;
};

export const useTaskStore = create<Store>((set, get) => ({
  tasks: loadTasks(),
  activity: loadActivity(),

  addTask: (title, priority) => {
    const task: Task = {
      id: uuid(),
      title,
      priority,
      status: "todo",
      createdAt: new Date().toISOString(),
    };

    const tasks = [...get().tasks, task];
    const activity = [`Task created: ${title}`, ...get().activity];

    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("activity", JSON.stringify(activity));

    set({ tasks, activity });
  },

  moveTask: (id, status) => {
    const tasks = get().tasks.map((t) =>
      t.id === id ? { ...t, status } : t
    );

    const activity = [`Task moved to ${status}`, ...get().activity];

    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("activity", JSON.stringify(activity));

    set({ tasks, activity });
  },

  deleteTask: (id) => {
    const tasks = get().tasks.filter((t) => t.id !== id);
    const activity = [`Task deleted`, ...get().activity];

    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("activity", JSON.stringify(activity));

    set({ tasks, activity });
  },

  reset: () => {
    localStorage.removeItem("tasks");
    localStorage.removeItem("activity");
    set({ tasks: [], activity: [] });
  },
}));
