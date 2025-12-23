"use client";

import { motion } from "framer-motion";

export default function AILoader() {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Neural network circles */}
      <div className="relative w-16 h-16">
        {/* Outer rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-ember-500 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-gold-500 rounded-full" />
        </motion.div>

        {/* Middle counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-ember-600 rounded-full" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gold-600 rounded-full" />
        </motion.div>

        {/* Center pulsing core */}
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5] 
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-3 h-3 bg-gradient-to-br from-ember-500 to-gold-500 rounded-full" />
        </motion.div>

        {/* Glow effect */}
        <motion.div
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3] 
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-br from-ember-500/30 to-gold-500/30 rounded-full blur-xl"
        />
      </div>

      {/* Text */}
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

