import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold tracking-tight text-cyan-400"
      >
        Vite + React + Tailwind + Motion
      </motion.h1>
      <p className="mt-2 text-slate-400">Your boilerplate is ready to go.</p>
    </div>
  );
}