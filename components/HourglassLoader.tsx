"use client";

import { motion } from "framer-motion";

export default function HourglassLoader() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-8 h-12">
        {/* Top half */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-5 border-2 border-ember-500 rounded-t-full"
          style={{ borderBottom: "2px solid transparent" }}
        />
        
        {/* Middle neck */}
        <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-1 h-2 bg-ember-500" />
        
        {/* Bottom half */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-5 border-2 border-ember-500 rounded-b-full"
          style={{ borderTop: "2px solid transparent" }}
        />
        
        {/* Falling sand - top */}
        <motion.div
          animate={{
            y: [0, 16],
            opacity: [1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-[6px] left-1/2 -translate-x-1/2 w-2 h-2 bg-gradient-to-b from-ember-500 to-ember-600 rounded-full"
        />
        
        {/* Accumulating sand - bottom */}
        <motion.div
          animate={{
            height: ["0px", "12px"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-[6px] left-1/2 -translate-x-1/2 w-4 bg-gradient-to-t from-ember-500 to-ember-600 rounded-b-lg"
          style={{ borderRadius: "0 0 8px 8px" }}
        />
        
        {/* Rotating animation for whole hourglass */}
        <motion.div
          animate={{ rotate: 180 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 0.5,
            ease: "easeInOut",
          }}
          className="absolute inset-0"
        />
      </div>
      
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-xs text-ember-500 font-medium"
      >
        Thinking...
      </motion.p>
    </div>
  );
}

