"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface FlowStep {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface FlowDiagramProps {
  steps: FlowStep[];
}

export default function FlowDiagram({ steps }: FlowDiagramProps) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center gap-4 md:gap-8 flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="flex-1 rounded-2xl bg-card border-2 border-ember-500/20 p-6 hover:border-ember-500/40 transition-all"
          >
            {step.icon && <div className="mb-4">{step.icon}</div>}
            <h4 className="font-serif text-lg mb-2 text-ink-primary">{step.title}</h4>
            <p className="text-sm text-ink-secondary">{step.description}</p>
          </motion.div>
          {index < steps.length - 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + 0.1 }}
              className="hidden md:block"
            >
              <ArrowRight className="w-6 h-6 text-ember-500" />
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

