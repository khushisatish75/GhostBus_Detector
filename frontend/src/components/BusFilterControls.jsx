import React from "react";
import { motion } from "framer-motion";
import { BarChart3, Bus, Ghost } from "lucide-react";

export default function BusFilterControls({ activeFilter, onFilterChange }) {
  const filters = [
    { key: "all", label: "All Buses", icon: <BarChart3 size={18} /> },
    { key: "active", label: "Active Buses", icon: <Bus size={18} /> },
    { key: "ghost", label: "Ghost Buses", icon: <Ghost size={18} /> },
  ];

  return (
    <div className="absolute top-4 left-[290px] w-[280px] bg-white/80 dark:bg-gray-900/80 p-3 rounded-2xl shadow-lg flex gap-3 z-[1000]">
      {filters.map((f) => (
        <motion.button
          key={f.key}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFilterChange(f.key)}
          className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl font-medium transition ${
            activeFilter === f.key
              ? "bg-blue-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
        >
          {f.icon}
          {f.label}
        </motion.button>
      ))}
    </div>
  );
}
