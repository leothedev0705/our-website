"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface VisualDiagramProps {
  children: ReactNode;
  className?: string;
  variant?: "network" | "ecosystem" | "flow" | "architecture";
}

export default function VisualDiagram({ children, className = "", variant = "network" }: VisualDiagramProps) {
  const variants = {
    network: "bg-gradient-to-br from-ember-500/10 via-secondary/5 to-accent/5",
    ecosystem: "bg-gradient-to-br from-ivory-100 to-ivory-50",
    flow: "bg-gradient-to-r from-ember-500/10 to-secondary/10",
    architecture: "bg-gradient-to-br from-obsidian-900 to-obsidian-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`rounded-3xl p-8 border border-ember-500/20 ${variants[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
}

