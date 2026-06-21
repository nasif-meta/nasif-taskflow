import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Pencil, Trash2, Calendar, Tag, AlertTriangle } from "lucide-react";
import type { Task, Category, Priority } from "../types";
import { CATEGORIES, PRIORITIES, CATEGORY_COLORS, PRIORITY_COLORS } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description);
  const [editCategory, setEditCategory] = useState<Category>(task.category);
  const [editPriority, setEditPriority] = useState<Priority>(task.priority);
  const [editDueDate, setEditDueDate] = useState(task.dueDate);
  const [showDelete, setShowDelete] = useState(false);

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status === "pending";

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(task.id, {
      title: editTitle.trim(),
      description: editDesc.trim(),
      category: editCategory,
      priority: editPriority,
      dueDate: editDueDate,
    });
    setIsEditing(false);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (d.toDateString() === today.toDateString()) return "Today";
    if (d.toDateString() === tomorrow.toDateString()) return "Tomorrow";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (isEditing) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-4 space-y-3"
      >
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="glass-input w-full px-3 py-2 text-sm"
          autoFocus
        />
        <textarea
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          className="glass-input w-full px-3 py-2 text-sm resize-none"
          rows={2}
        />
        <div className="grid grid-cols-3 gap-2">
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value as Category)}
            className="glass-input px-3 py-2 text-xs appearance-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-[#161628]">{c}</option>
            ))}
          </select>
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value as Priority)}
            className="glass-input px-3 py-2 text-xs appearance-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p} className="bg-[#161628]">{p}</option>
            ))}
          </select>
          <input
            type="date"
            value={editDueDate}
            onChange={(e) => setEditDueDate(e.target.value)}
            className="glass-input px-3 py-2 text-xs"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={handleSave} className="gradient-btn flex-1 py-2 text-xs">Save</button>
          <button onClick={() => setIsEditing(false)} className="flex-1 py-2 text-xs rounded-xl bg-white/[0.04] text-slate-400 hover:bg-white/[0.06] border border-white/[0.08]">Cancel</button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`glass-card p-4 group transition-all duration-300 hover-lift ${
        task.status === "completed" ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-300 ${
            task.status === "completed"
              ? "bg-gradient-to-br from-accent-indigo to-accent-purple border-transparent"
              : "border-slate-600 hover:border-accent-indigo"
          }`}
        >
          {task.status === "completed" && <Check size={12} className="text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-medium text-sm truncate ${
              task.status === "completed" ? "text-slate-500 line-through" : "text-slate-100"
            }`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => setIsEditing(true)} className="p-1.5 text-slate-500 hover:text-accent-indigo transition-colors rounded-lg hover:bg-white/5">
                <Pencil size={14} />
              </button>
              <button onClick={() => setShowDelete(true)} className="p-1.5 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {task.description && (
            <p className={`text-xs mt-1 ${task.status === "completed" ? "text-slate-600" : "text-slate-400"}`}>
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium"
              style={{ backgroundColor: `${CATEGORY_COLORS[task.category]}20`, color: CATEGORY_COLORS[task.category] }}
            >
              <Tag size={10} />
              {task.category}
            </span>
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium"
              style={{ backgroundColor: `${PRIORITY_COLORS[task.priority]}20`, color: PRIORITY_COLORS[task.priority] }}
            >
              <AlertTriangle size={10} />
              {task.priority}
            </span>
            {task.dueDate && (
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium ${
                isOverdue ? "bg-red-500/20 text-red-400" : "bg-white/5 text-slate-400"
              }`}>
                <Calendar size={10} />
                {formatDate(task.dueDate)}
                {isOverdue && " (Overdue)"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Delete confirmation */}
      {showDelete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-[#0a0a0f]/90 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center gap-3 z-10"
        >
          <p className="text-sm text-slate-300">Delete this task?</p>
          <div className="flex gap-2">
            <button onClick={() => { onDelete(task.id); setShowDelete(false); }} className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-xs hover:bg-red-500/30 transition-colors">Delete</button>
            <button onClick={() => setShowDelete(false)} className="px-4 py-2 bg-white/5 text-slate-400 rounded-lg text-xs hover:bg-white/10 transition-colors">Cancel</button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
