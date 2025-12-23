"use client";

import { motion } from "framer-motion";

export default function FunDivider() {
  return (
    <div className="relative w-full h-24 flex items-center justify-center my-16">
      {/* Animated dots */}
      <div className="absolute inset-0 flex items-center justify-center gap-2">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
            className="w-2 h-2 rounded-full bg-gradient-to-r from-ember-500 to-gold-500"
          />
        ))}
      </div>

      {/* Center decoration */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-ember-500/20 to-gold-500/20 border border-ember-500/30 flex items-center justify-center"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-6 rounded-full bg-gradient-to-br from-ember-500 to-gold-500"
        />
      </motion.div>

      {/* Curved lines */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <motion.path
          d="M 0 50 Q 25 30, 50 50 T 100 50"
          stroke="url(#gradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          vectorEffect="non-scaling-stroke"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C2F22" stopOpacity="0" />
            <stop offset="50%" stopColor="#8C2F22" stopOpacity="1" />
            <stop offset="100%" stopColor="#B59A52" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

