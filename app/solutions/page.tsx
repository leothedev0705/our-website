"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import WavyDivider from "@/components/WavyDivider";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Brain, Network, Sparkles } from "lucide-react";
import StaggerChildren from "@/components/StaggerChildren";
import VisualDiagram from "@/components/VisualDiagram";
import EcosystemDiagram from "@/components/EcosystemDiagram";
import PremiumHero from "@/components/PremiumHero";
import Image from "next/image";

export default function Solutions() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <Network className="w-4 h-4 text-ember-500" />, text: "Our Solutions" }}
        title="Our Solutions"
        subtitle="We don't build products—we build solutions on ecosystems. Each solution is designed to solve real problems for real people, built on shared AI intelligence and infrastructure."
        imageUrl="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=2000&auto=format&fit=crop"
        imageAlt="Technology solutions"
      />

      {/* Ecosystem Overview */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&auto=format&fit=crop"
            alt="Ecosystem"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Ecosystem</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Built on Shared Intelligence
              </h2>
              <p className="text-lg text-ink-secondary max-w-2xl mx-auto">
                Every platform benefits from the entire ecosystem&apos;s intelligence, infrastructure, and design principles.
              </p>
            </div>
          </AnimatedText>

          <VisualDiagram variant="network" className="rounded-architectural mb-16">
            <EcosystemDiagram />
          </VisualDiagram>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Shared AI Models",
                desc: "Intelligence compounds across platforms",
                icon: Brain,
              },
              {
                title: "Shared Infrastructure",
                desc: "Scalable, reliable, secure foundation",
                icon: Network,
              },
              {
                title: "Shared Design",
                desc: "Consistent, trusted, timeless principles",
                icon: Sparkles,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full hover:border-ember-500/40 transition-all">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mx-auto mb-6">
                      <item.icon className="w-7 h-7 text-ember-500" />
                    </div>
                    <h3 className="font-serif text-xl mb-3 text-ink-primary">{item.title}</h3>
                    <p className="text-ink-secondary">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* Platform Cards */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&auto=format&fit=crop"
            alt="Solutions"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Solutions</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Our Solutions
              </h2>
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
                  whileHover={{ scale: 1.02, y: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="h-full cursor-pointer"
                >
                  <Card className={`border-2 ${platform.borderColor} bg-card hover:border-ember-500/40 transition-all duration-300 rounded-architectural overflow-hidden h-full`}>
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
                      <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-ivory-100bg-obsidian-800 border border-ember-500/10">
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

      {/* Ecosystem Benefits */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&auto=format&fit=crop"
            alt="Benefits"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Benefits</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why Ecosystems Matter
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Intelligence Compounds",
                text: "When Infinity solves a compliance problem, that solution strengthens MedAscend's security. When MedAscend builds zero-hallucination AI, that rigor improves Infinity's financial assistant. Intelligence compounds across the ecosystem.",
                icon: Network,
              },
              {
                title: "Infrastructure Scales",
                text: "Shared infrastructure means every platform benefits from improvements. When we optimize for scale, all platforms scale. When we improve reliability, all platforms become more reliable. This is how ecosystems compound value.",
                icon: TrendingUp,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-6">
                      <item.icon className="w-6 h-6 text-ember-500" />
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-ink-primary">{item.title}</h3>
                    <p className="text-ink-secondary leading-relaxed">{item.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

