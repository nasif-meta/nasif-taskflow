import { motion } from "framer-motion";
import { CheckCircle2, Clock, ListTodo, AlertCircle } from "lucide-react";
import type { Task } from "../types";

interface StatsBarProps {
  tasks: Task[];
}

export default function StatsBar({ tasks }: StatsBarProps) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = total - completed;
  const highPriority = tasks.filter((t) => t.priority === "High" && t.status === "pending").length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: "Total", value: total, icon: ListTodo, color: "from-accent-indigo to-accent-purple" },
    { label: "Pending", value: pending, icon: Clock, color: "from-accent-pink to-accent-orange" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "from-accent-teal to-accent-indigo" },
    { label: "High Priority", value: highPriority, icon: AlertCircle, color: "from-red-500 to-accent-pink" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="glass-card p-5 hover-lift"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
              <stat.icon size={20} />
            </div>
            <span className="text-2xl font-bold text-slate-100 font-display">{stat.value}</span>
          </div>
          <p className="text-sm text-slate-400">{stat.label}</p>
        </motion.div>
      ))}

      {/* Progress bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="col-span-2 lg:col-span-4 glass-card p-5"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-slate-300">Overall Progress</span>
          <span className="text-sm font-bold text-accent-indigo">{progress}%</span>
        </div>
        <div className="w-full h-3 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-pink rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
