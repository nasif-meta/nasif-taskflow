import { motion } from "framer-motion";
import { ClipboardList, Plus } from "lucide-react";

interface EmptyStateProps {
  onAdd: () => void;
  message?: string;
}

export default function EmptyState({ onAdd, message = "No tasks yet" }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-12 text-center flex flex-col items-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-indigo/20 to-accent-purple/20 flex items-center justify-center mb-4">
        <ClipboardList size={32} className="text-accent-indigo" />
      </div>
      <h3 className="text-lg font-semibold text-slate-200 font-display mb-2">{message}</h3>
      <p className="text-sm text-slate-400 mb-6 max-w-xs mx-auto">
        Add your first task to get started. Stay organized and track your progress.
      </p>
      <button
        onClick={onAdd}
        className="gradient-btn px-5 py-2.5 flex items-center gap-2 text-sm"
      >
        <Plus size={16} />
        Add Task
      </button>
    </motion.div>
  );
}
