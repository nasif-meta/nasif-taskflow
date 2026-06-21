import { AnimatePresence } from "framer-motion";
import type { Task, FilterType, SortType } from "../types";
import TaskItem from "./TaskItem";
import EmptyState from "./EmptyState";

interface TaskListProps {
  tasks: Task[];
  filter: FilterType;
  sort: SortType;
  search: string;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export default function TaskList({ tasks, filter, sort, search, onToggle, onEdit, onDelete, onAdd }: TaskListProps) {
  const today = new Date().toISOString().split("T")[0];

  const filtered = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    switch (filter) {
      case "pending":
        return task.status === "pending";
      case "completed":
        return task.status === "completed";
      case "today":
        return task.dueDate === today;
      case "upcoming":
        return task.dueDate && task.dueDate > today && task.status === "pending";
      default:
        return true;
    }
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "priority": {
        const pMap = { High: 3, Medium: 2, Low: 1 };
        return pMap[b.priority] - pMap[a.priority];
      }
      case "dueDate":
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "newest":
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  if (sorted.length === 0) {
    return <EmptyState onAdd={onAdd} message={search ? "No matching tasks" : "No tasks yet"} />;
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {sorted.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
