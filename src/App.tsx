import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { CalendarDays, LayoutDashboard } from "lucide-react";
import { ThemeProvider } from "./hooks/useTheme";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Task, FilterType, SortType } from "./types";
import Background from "./components/Background";
import ThemeToggle from "./components/ThemeToggle";
import Navbar from "./components/Navbar";
import StatsBar from "./components/StatsBar";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getTodayDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function AppContent() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("nasif-tasks", []);
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("newest");
  const [search, setSearch] = useState("");

  const addTask = useCallback(
    (taskData: Omit<Task, "id" | "createdAt" | "status" | "completedAt">) => {
      const newTask: Task = {
        ...taskData,
        id: generateId(),
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [setTasks]
  );

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                status: t.status === "completed" ? "pending" : "completed",
                completedAt:
                  t.status === "pending" ? new Date().toISOString() : undefined,
              }
            : t
        )
      );
    },
    [setTasks]
  );

  const editTask = useCallback(
    (id: string, updates: Partial<Task>) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    },
    [setTasks]
  );

  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const total = tasks.length;
  const progress = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100 relative overflow-hidden">
      <Background />
      <ThemeToggle />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-12">
        <Navbar />

        {/* Greeting Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 mb-6"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-display">
            {getGreeting()},{" "}
            <span className="gradient-text">Nasif</span>
          </h2>
          <p className="text-slate-400 mt-1 flex items-center gap-2">
            <CalendarDays size={16} className="text-accent-indigo" />
            {getTodayDate()}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="mb-6">
          <StatsBar tasks={tasks} />
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
        >
          <div>
            <h3 className="text-lg font-semibold font-display flex items-center gap-2">
              <LayoutDashboard size={18} className="text-accent-indigo" />
              Your Tasks
            </h3>
            <p className="text-sm text-slate-400">
              {pendingCount} pending, {completedCount} completed
              {progress > 0 && ` · ${progress}% done`}
            </p>
          </div>
          <TaskForm onAdd={addTask} />
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mb-6"
        >
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            sort={sort}
            setSort={setSort}
            search={search}
            setSearch={setSearch}
            count={tasks.length}
          />
        </motion.div>

        {/* Task List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <TaskList
            tasks={tasks}
            filter={filter}
            sort={sort}
            search={search}
            onToggle={toggleTask}
            onEdit={editTask}
            onDelete={deleteTask}
            onAdd={() => {}}
          />
        </motion.div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
