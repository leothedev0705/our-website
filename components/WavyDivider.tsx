"use client";

import { motion } from "framer-motion";

export default function WavyDivider() {
  return (
    <div className="relative w-full h-20 flex items-center justify-center my-16 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
      >
        <motion.path
          d="M0,60 Q180,20 360,60 T720,60 T1080,60 T1440,60"
          stroke="url(#wavyGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          vectorEffect="non-scaling-stroke"
        />
        <motion.path
          d="M0,60 Q180,100 360,60 T720,60 T1080,60 T1440,60"
          stroke="url(#wavyGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
          vectorEffect="non-scaling-stroke"
        />
        <defs>
          <linearGradient id="wavyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C2F22" stopOpacity="0" />
            <stop offset="50%" stopColor="#8C2F22" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#B59A52" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

