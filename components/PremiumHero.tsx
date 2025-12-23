"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import NeuralNetworkBackground from "./NeuralNetworkBackground";
import Image from "next/image";
import { Sparkles } from "lucide-react";

interface PremiumHeroProps {
  badge?: { icon: ReactNode; text: string };
  title: string;
  subtitle: string | ReactNode;
  imageUrl: string;
  imageAlt: string;
}

export default function PremiumHero({
  badge,
  title,
  subtitle,
  imageUrl,
  imageAlt,
}: PremiumHeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-ivory-50/30 to-background">
      {/* Neural Network Background */}
      <NeuralNetworkBackground />
      
      {/* Geometric Background Image with Curved Edges */}
      <div className="absolute inset-0">
        {/* Top curved fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-10" />
        
        <div className="absolute inset-0 bg-gradient-to-br from-ember-500/3 via-transparent to-gold-500/3" />
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover opacity-15"
          priority
          quality={90}
        />
        {/* Geometric overlay pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(140,47,34,0.05),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(140,47,34,0.02)_49%,rgba(140,47,34,0.02)_51%,transparent_52%)] bg-[length:40px_40px]" />
        
        {/* Bottom curved wave matching navbar style */}
        <div className="absolute -bottom-1 left-0 right-0 h-24 z-10">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 120">
            <path 
              d="M0,60 Q360,20 720,60 T1440,60 L1440,120 L0,120 Z" 
              fill="currentColor"
              className="text-background"
            />
          </svg>
        </div>
      </div>
      
      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-96 h-96 bg-ember-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gold-500/15 rounded-full blur-3xl"
      />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-32 text-center">
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-ember-500/10 via-ember-500/5 to-gold-500/10 backdrop-blur-xl border border-ember-500/30 shadow-lg shadow-ember-500/10"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {badge.icon}
              </motion.div>
              <span className="text-sm font-semibold tracking-wide text-ember-600">
                {badge.text}
              </span>
            </motion.div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] mb-8 text-ink-primary">
            {title.includes("\n") ? (
              title.split("\n").map((line, lineIndex) => (
                <motion.span
                  key={lineIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 + lineIndex * 0.2 }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))
            ) : (
              title.split(" ").map((word, index) => {
                const words = title.split(" ");
                const isLast = index === words.length - 1;
                return (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                    className=""
                  >
                    {word}{index < words.length - 1 ? " " : ""}
                  </motion.span>
                );
              })
            )}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {typeof subtitle === "string" ? (
            <p className="text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto leading-relaxed font-light text-ink-secondary">
              {subtitle}
            </p>
          ) : (
            <div className="text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto leading-relaxed font-light text-ink-secondary">
              {subtitle}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

