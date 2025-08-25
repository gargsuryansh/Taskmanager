// src/pages/Tasks.tsx
import { useEffect, useState } from "react";
import API from "../api/axios";

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get("/tasks");
        setTasks(res.data);
      } catch (err: any) {
        setError("Failed to load tasks. Are you logged in?");
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">My Tasks</h1>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form
  onSubmit={async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/tasks", { title, description });
      setTasks((prev) => [...prev, res.data]);
      setTitle("");
      setDescription("");
    } catch {
      setError("Failed to add task.");
    }
  }}
  className="mb-6 bg-white p-4 shadow rounded space-y-4 max-w-md mx-auto"
>
  <input
    type="text"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="Title"
    className="w-full p-2 border rounded"
    required
  />
  <textarea
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Description"
    className="w-full p-2 border rounded"
  />
  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
    Add Task
  </button>
</form>

      {tasks.map((task) => (
  <li
    key={task.id}
    className={`p-4 bg-white shadow rounded flex justify-between items-center ${
      task.completed ? "opacity-60 line-through" : ""
    }`}
  >
    <div>
      <h2 className="text-lg font-semibold">{task.title}</h2>
      <p className="text-gray-600">{task.description}</p>
    </div>
    <div className="space-x-2">
      <button
        onClick={async () => {
          await API.patch(`/tasks/${task.id}`, {
            completed: !task.completed,
          });
          setTasks((prev) =>
            prev.map((t) =>
              t.id === task.id ? { ...t, completed: !t.completed } : t
            )
          );
        }}
        className="text-green-600 font-medium"
      >
        {task.completed ? "Undo" : "Complete"}
      </button>
      <button
        onClick={async () => {
          await API.delete(`/tasks/${task.id}`);
          setTasks((prev) => prev.filter((t) => t.id !== task.id));
        }}
        className="text-red-500 font-medium"
      >
        Delete
      </button>
    </div>
  </li>
))}

    </div>
  );
}
