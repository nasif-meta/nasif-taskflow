import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Calendar, Tag, AlertTriangle } from "lucide-react";
import type { Task, Category, Priority } from "../types";
import { CATEGORIES, PRIORITIES } from "../types";

interface TaskFormProps {
  onAdd: (task: Omit<Task, "id" | "createdAt" | "status" | "completedAt">) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("Work");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }
    onAdd({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
    });
    setTitle("");
    setDescription("");
    setCategory("Work");
    setPriority("Medium");
    setDueDate("");
    setError("");
    setIsOpen(false);
  };

  return (
    <div>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="gradient-btn px-5 py-3 flex items-center gap-2 text-sm w-full sm:w-auto justify-center"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Plus size={18} />
        New Task
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0f]/80 backdrop-blur-sm p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card w-full max-w-lg p-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Corner glows */}
              <div className="absolute -top-10 -left-10 w-[120px] h-[120px] rounded-full bg-accent-indigo/25 blur-[50px] pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-[120px] h-[120px] rounded-full bg-accent-purple/25 blur-[50px] pointer-events-none" />

              <div className="flex items-center justify-between mb-6 relative z-10">
                <h2 className="text-xl font-bold text-slate-100 font-display">Create New Task</h2>
                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setError(""); }}
                    placeholder="What needs to be done?"
                    className="glass-input w-full px-4 py-3 text-sm"
                    autoFocus
                  />
                  {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add details..."
                    rows={2}
                    className="glass-input w-full px-4 py-3 text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block">Category</label>
                    <div className="relative">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as Category)}
                        className="glass-input w-full pl-9 pr-4 py-3 text-sm appearance-none cursor-pointer"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c} className="bg-[#161628]">{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block">Priority</label>
                    <div className="relative">
                      <AlertTriangle size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as Priority)}
                        className="glass-input w-full pl-9 pr-4 py-3 text-sm appearance-none cursor-pointer"
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p} className="bg-[#161628]">{p}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Due Date</label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="glass-input w-full pl-9 pr-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <button type="submit" className="gradient-btn w-full py-3.5 mt-2">
                  Create Task
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
