import type { Task } from "../types";

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

const priorityColors = {
  low: "text-green-400",
  medium: "text-yellow-400",
  high: "text-red-400",
};

function TaskCard({ task, onDelete, onToggle }: TaskCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2
          className={`text-xl font-semibold ${
            task.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {task.title}
        </h2>
        <span
          className={`text-sm font-medium ${priorityColors[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>
      <div className="flex gap-3 self-end">
        <button
          onClick={() => onToggle(task.id)}
          className="text-blue-400 hover:text-blue-600"
        >
          ✓
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-400 hover:text-red-600"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
