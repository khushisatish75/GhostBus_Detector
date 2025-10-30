import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Sidebar({ buses }) {
  const [open, setOpen] = useState(true);

  const activeCount = buses.filter((b) => b.type === "active").length;
  const ghostCount = buses.filter((b) => b.type === "ghost").length;

  return (
    <div className="absolute top-0 left-0 h-full z-[1000] flex">
      {/* Sidebar */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="w-[260px] h-full bg-white/90 dark:bg-gray-900/90 shadow-xl p-4 flex flex-col"
          >
            <h2 className="text-xl font-bold mb-4">🚍 Bus Tracker</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>🚌 Active Buses:</span>
                <span className="font-semibold">{activeCount}</span>
              </div>
              <div className="flex justify-between">
                <span>👻 Ghost Buses:</span>
                <span className="font-semibold">{ghostCount}</span>
              </div>
              <div className="flex justify-between">
                <span>📊 Total:</span>
                <span className="font-semibold">{buses.length}</span>
              </div>
            </div>

            <div className="mt-6">
              <input
                type="text"
                placeholder="🔍 Search bus..."
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 focus:outline-none"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="absolute top-4 left-4 z-[1100] p-2 rounded-full bg-blue-500 text-white shadow-lg"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </motion.button>
    </div>
  );
}
