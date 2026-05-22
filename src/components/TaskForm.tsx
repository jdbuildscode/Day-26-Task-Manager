import { useState } from "react";
import type { Priority } from "../types";

interface TaskFormProps {
  onAdd: (title: string, priority: Priority) => void;
}

function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  function handleSubmit() {
    if (!title) return;
    onAdd(title, priority);
    setTitle("");
    setPriority("medium");
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-gray-800 text-white rounded-lg p-3 outline-none"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="bg-gray-800 text-white rounded-lg p-3 outline-none"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg p-3"
      >
        Add Task
      </button>
    </div>
  );
}

export default TaskForm;
