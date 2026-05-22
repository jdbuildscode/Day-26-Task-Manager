export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;
}
export function isHighPriority(task: Task): boolean {
  return task.priority === "high";
}
export type PartialTask = Partial<Task>;
export type ReadonlyTask = Readonly<Task>;
export type TaskTitleOnly = Pick<Task, "id" | "title">;
