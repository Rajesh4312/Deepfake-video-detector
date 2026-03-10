import React from "react";
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center mt-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="w-16 h-16 border-4 border-t-transparent border-blue-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-300 animate-pulse">Analyzing video with AI...</p>
    </motion.div>
  );
}
