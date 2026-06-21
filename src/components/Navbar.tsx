import { motion } from "framer-motion";
import { ListTodo } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-40 w-full"
    >
      <div className="glass-card mx-4 mt-4 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-purple flex items-center justify-center text-white font-bold text-lg font-display relative overflow-hidden shadow-[0_8px_32px_rgba(99,102,241,0.35),inset_0_0_0_1px_rgba(255,255,255,0.1)]"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine" />
            <ListTodo size={20} />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold text-slate-100 font-display tracking-tight">Nasif TaskFlow</h1>
            <p className="text-xs text-slate-400">Stay organized, stay productive</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-accent-indigo/5 border border-accent-indigo/15 rounded-full text-xs text-accent-indigo font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-accent-indigo to-accent-purple animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
            CSE Final Year • UI/UX & Frontend Developer
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-indigo to-accent-purple flex items-center justify-center text-white font-bold text-sm font-display shadow-[0_4px_16px_rgba(99,102,241,0.3)]">
            N
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
