"use client";

import { motion } from "framer-motion";
import { Brain, Database, Shield, Zap, ArrowRight } from "lucide-react";

export default function EcosystemDiagram() {
  const sharedResources = [
    { icon: Brain, label: "AI Models", description: "Shared across all solutions" },
    { icon: Database, label: "Infrastructure", description: "One backbone, infinite scale" },
    { icon: Shield, label: "Security", description: "Enterprise-grade protection" },
    { icon: Zap, label: "Intelligence", description: "Compound learning effect" },
  ];

  return (
    <div className="relative w-full py-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h3 className="font-serif text-2xl font-semibold text-ink-primary mb-2">
          Shared Ecosystem
        </h3>
        <p className="text-sm text-ink-secondary">One platform benefits all platforms</p>
      </motion.div>

      {/* Shared Resources Grid - Perfectly consistent */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {sharedResources.map((resource, index) => (
          <motion.div
            key={resource.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="relative p-5 rounded-xl bg-gradient-to-br from-ember-500/5 to-ember-500/10 border border-ember-500/20 text-center group h-[140px] flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-gradient-to-br from-ember-500 to-ember-700 flex items-center justify-center shadow-md shadow-ember-500/30 group-hover:shadow-lg group-hover:shadow-ember-500/50 transition-all flex-shrink-0">
              <resource.icon className="w-5 h-5 text-ivory-50" />
            </div>
            <h4 className="font-semibold text-sm text-ink-primary mb-1">{resource.label}</h4>
            <p className="text-xs text-ink-secondary leading-tight px-2">{resource.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Flow Diagram - Clean and logical */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8"
      >
        {/* Infinity */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="px-6 py-4 rounded-xl bg-gradient-to-r from-ember-500/10 to-gold-500/10 border border-ember-500/30 w-full md:w-[180px] text-center h-[80px] flex flex-col items-center justify-center"
        >
          <p className="font-serif font-semibold text-base text-ember-600 mb-0.5">Infinity</p>
          <p className="text-xs text-ink-secondary font-medium">Finance</p>
        </motion.div>

        {/* Arrow */}
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block flex-shrink-0"
        >
          <ArrowRight className="w-5 h-5 text-ember-500" />
        </motion.div>

        {/* Vertical arrow for mobile */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="md:hidden flex-shrink-0"
        >
          <ArrowRight className="w-5 h-5 text-ember-500 rotate-90" />
        </motion.div>

        {/* Core */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="px-8 py-5 rounded-xl bg-gradient-to-br from-ember-500 to-ember-700 shadow-lg shadow-ember-500/30 relative overflow-hidden w-full md:w-[200px] text-center h-[80px] flex flex-col items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]" />
          <p className="font-serif font-bold text-lg text-ivory-50 relative z-10 mb-0.5">Shared Core</p>
          <p className="text-xs text-ivory-200 relative z-10 font-medium">AI • Infra • Data</p>
        </motion.div>

        {/* Arrow */}
        <motion.div
          animate={{ x: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block flex-shrink-0"
        >
          <ArrowRight className="w-5 h-5 text-ember-500 rotate-180" />
        </motion.div>

        {/* Vertical arrow for mobile */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="md:hidden flex-shrink-0"
        >
          <ArrowRight className="w-5 h-5 text-ember-500 rotate-90" />
        </motion.div>

        {/* MedAscend */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="px-6 py-4 rounded-xl bg-gradient-to-r from-gold-500/10 to-ember-500/10 border border-ember-500/30 w-full md:w-[180px] text-center h-[80px] flex flex-col items-center justify-center"
        >
          <p className="font-serif font-semibold text-base text-ember-600 mb-0.5">MedAscend</p>
          <p className="text-xs text-ink-secondary font-medium">Healthcare</p>
        </motion.div>
      </motion.div>

      {/* Explanation */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="text-center mt-8 max-w-2xl mx-auto"
      >
        <p className="text-sm text-ink-secondary italic font-serif">
          When one platform improves, all platforms improve. This is inevitability by design.
        </p>
      </motion.div>
    </div>
  );
}
