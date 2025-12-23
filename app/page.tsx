"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import StaggerChildren from "@/components/StaggerChildren";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Network, Shield, Sparkles, TrendingUp, Users } from "lucide-react";
import VisualDiagram from "@/components/VisualDiagram";
import EcosystemDiagram from "@/components/EcosystemDiagram";
import NeuralNetworkBackground from "@/components/NeuralNetworkBackground";
import Image from "next/image";

export default function Home() {
  return (
    <div className="pt-0">
      {/* Hero Section — Premium & Immersive */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-ivory-50 via-background to-ivory-100">
        {/* Neural Network Background */}
        <NeuralNetworkBackground />
        
        {/* Geometric Background Image with Neural Network Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-ember-500/5 via-transparent to-gold-500/5" />
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop"
            alt="AI intelligence ecosystem"
            fill
            className="object-cover opacity-10 mix-blend-soft-light"
            priority
            quality={90}
          />
          {/* Geometric overlay pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(140,47,34,0.05),transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(140,47,34,0.02)_49%,rgba(140,47,34,0.02)_51%,transparent_52%)] bg-[length:40px_40px]" />
        </div>
        
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-96 h-96 bg-ember-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-ember-500/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
        />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-ember-500/20 via-ember-500/10 to-ember-500/20 backdrop-blur-xl border border-ember-500/30 shadow-lg shadow-ember-500/10"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-ember-500" />
              </motion.div>
              <span className="text-sm font-semibold text-ink-primary tracking-wide">AI-Applied Intelligence Organization</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-8"
          >
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[1.05] mb-8 text-balance">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="block text-ink-primary drop-shadow-2xl"
              >
                We build systems
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="block bg-gradient-to-r from-ember-500 via-ember-600 to-ember-700 bg-clip-text text-transparent drop-shadow-2xl"
              >
                that think.
              </motion.span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-12"
          >
            <p className="text-xl md:text-2xl lg:text-3xl text-ink-secondary max-w-4xl mx-auto leading-relaxed text-center font-light">
              Ignis Primus is an AI-Applied Intelligence organization building intelligent solutions across
              finance and education. We don&apos;t build products—we build{" "}
              <span className="font-semibold text-ink-primary smart-gradient">
                solutions on ecosystems
              </span>
              {" "}powered by machine learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                asChild 
                className="text-lg px-10 py-7 bg-gradient-to-r from-ember-500 to-ember-600 hover:from-ember-600 hover:to-ember-700 text-ivory-50 shadow-2xl shadow-ember-500/30 border border-ember-400/30 backdrop-blur-sm transition-all duration-300"
              >
                <Link href="/solutions" className="font-semibold">
                  Explore Solutions
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                variant="outline" 
                asChild 
                className="text-lg px-10 py-7 border-2 border-ink-primary/40 text-ink-primary hover:bg-ivory-100 hover:border-ink-primary/60 backdrop-blur-sm transition-all duration-300 bg-background/50 font-semibold"
              >
                <Link href="/about" className="font-semibold">
                  Learn More
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats — Premium & Immersive */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              { label: "Solutions Built", value: "2+", icon: Network },
              { label: "Ecosystem Strength", value: "∞", icon: TrendingUp },
              { label: "Intelligence Shared", value: "100%", icon: Brain },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative p-10 rounded-architectural bg-gradient-to-br from-ivory-100/80 via-card to-ivory-100/80 backdrop-blur-xl border-2 border-ember-500/30 text-center hover:border-ember-500/50 transition-all duration-300 shadow-2xl shadow-ember-500/10"
              >
                <div className="absolute inset-0 rounded-architectural bg-gradient-to-br from-ember-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="relative z-10"
                >
                  <stat.icon className="w-8 h-8 text-ember-400 mb-6 mx-auto drop-shadow-lg" />
                </motion.div>
                <div className="relative z-10 text-5xl font-serif font-bold bg-gradient-to-r from-ink-primary to-ember-600 bg-clip-text text-transparent mb-3 drop-shadow-lg">
                  {stat.value}
                </div>
                <div className="relative z-10 text-sm text-ink-secondary font-semibold uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What Ignis Primus Is — Editorial, not flashy */}
      <section className="relative py-32 bg-ivory-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop"
            alt="AI intelligence network"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <AnimatedText>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-px h-8 bg-ember-500" />
                  <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">About Us</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight text-ink-primary">
                  What Ignis Primus Is
                </h2>
              </AnimatedText>
              <div className="space-y-6">
                <AnimatedParagraph delay={0.1}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    As an <span className="font-medium text-ink-primary">AI-Applied Intelligence organization</span>, we operate differently from traditional companies.
                    We don&apos;t build products—we build <span className="font-medium text-ink-primary">solutions on ecosystems</span>.
                  </p>
                </AnimatedParagraph>
                <AnimatedParagraph delay={0.2}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    Our solutions are built on interconnected ecosystems where intelligence compounds. Shared AI models,
                    shared infrastructure patterns, shared design principles—this isn&apos;t efficiency, it&apos;s <span className="font-medium text-ink-primary">inevitability</span>.
                  </p>
                </AnimatedParagraph>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <VisualDiagram variant="ecosystem" className="rounded-architectural">
                <div className="p-12">
                  <div className="grid grid-cols-2 gap-6">
                    {[Brain, Network, Shield, TrendingUp].map((Icon, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="p-8 rounded-2xl bg-card border-2 border-ember-500/20 flex items-center justify-center hover:border-ember-500/40 transition-all"
                      >
                        <Icon className="w-10 h-10 text-ember-500" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </VisualDiagram>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Our Platforms — Editorial Style */}
      <section className="relative py-32 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop"
            alt="Technology ecosystem"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-20">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Our Solutions</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Built on Our Ecosystem
              </h2>
              <p className="text-lg text-ink-secondary max-w-2xl mx-auto">
                Each solution benefits from the entire ecosystem&apos;s intelligence.
              </p>
            </div>
          </AnimatedText>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Infinity",
                description: "A financial intelligence solution built on our AI-Applied Intelligence ecosystem. Built for trust, designed for scale, engineered for compliance.",
                href: "/solutions/infinity",
                borderColor: "border-ember-500/20",
                icon: TrendingUp,
                stats: [
                  { label: "MFDs", value: "1000+" },
                  { label: "Advisors", value: "5000+" },
                  { label: "Portfolios", value: "50K+" },
                ],
              },
              {
                title: "MedAscend",
                description: "A NEET PG AI solution built on our AI-Applied Intelligence ecosystem. Zero-hallucination medical AI with nineteen subject-specific tutors, built to serve hundreds of thousands of medical students.",
                href: "/solutions/medascend",
                borderColor: "border-ember-500/20",
                icon: Brain,
                stats: [
                  { label: "Scale", value: "Enterprise" },
                  { label: "Tutors", value: "19" },
                  { label: "Accuracy", value: "100%" },
                ],
              },
            ].map((platform) => (
              <Link key={platform.title} href={platform.href}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="h-full cursor-pointer"
                >
                  <Card className={`border-2 ${platform.borderColor} bg-card hover:border-ember-500/40 transition-all duration-300 h-full`}>
                    <CardContent className="p-10 h-full flex flex-col">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center">
                          <platform.icon className="w-8 h-8 text-ember-500" />
                        </div>
                        <ArrowRight className="w-6 h-6 text-ink-muted group-hover:text-ember-500 transition-colors" />
                      </div>
                      <h3 className="font-serif text-3xl mb-4 text-ink-primary">
                        {platform.title}
                      </h3>
                      <p className="text-ink-secondary mb-6 leading-relaxed text-lg flex-grow">
                        {platform.description}
                      </p>
                      
                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-ivory-100 border border-ember-500/10">
                        {platform.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <div className="text-2xl font-bold text-ink-primary mb-1">{stat.value}</div>
                            <div className="text-xs text-ink-secondary">{stat.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-2 text-ember-500 font-semibold hover:gap-4 transition-all group">
                        Explore {platform.title}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Philosophy — Editorial, Stone-like */}
      <section className="relative py-32 bg-ivory-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop"
            alt="Philosophy and principles"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-20">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Our Philosophy</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Built on Principles
              </h2>
            </div>
          </AnimatedText>
          <div className="space-y-12">
            {[
              {
                title: "Solutions on Ecosystems",
                text: "We build solutions on ecosystems, not products. Every solution we create is part of an interconnected intelligence network, solving real problems for real people in industries where mistakes have real consequences.",
              },
              {
                title: "AI-Applied Intelligence",
                text: "As an AI-Applied Intelligence organization, we move deliberately because we move correctly. Features can be shipped quickly. Ecosystems cannot. We choose ecosystems.",
              },
              {
                title: "Designed Trust",
                text: "We design trust into every solution, built on ecosystems that compound intelligence. Trust is earned through consistency, clarity, and competence—designed into every interaction, every decision, every line of code across our entire ecosystem.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative pl-8 border-l-2 border-ember-500/30"
              >
                <h3 className="font-serif text-2xl mb-4 text-ink-primary">{item.title}</h3>
                <p className="text-lg text-ink-secondary leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action — Restrained, Sacred */}
      <section className="relative py-32 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&auto=format&fit=crop"
            alt="Future vision"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center z-10">
          <AnimatedText>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight text-ink-primary">
              Build systems that matter
            </h2>
          </AnimatedText>
          <AnimatedParagraph delay={0.2}>
            <p className="text-xl text-ink-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
              We&apos;re looking for people who think in systems, not features. If this resonates, we should talk.
            </p>
          </AnimatedParagraph>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" asChild className="text-lg px-8 py-6 bg-ember-500 hover:bg-ember-700 text-ivory-50">
              <Link href="/careers">View Careers</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 border-ink-muted/30 text-ink-primary hover:bg-ivory-100 hover:border-ember-500/30 bg-background backdrop-blur-sm font-semibold shadow-lg">
              <Link href="/about">Learn More</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
