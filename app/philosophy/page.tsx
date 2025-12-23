"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import WavyDivider from "@/components/WavyDivider";
import { Card, CardContent } from "@/components/ui/card";
import VisualDiagram from "@/components/VisualDiagram";
import FlowDiagram from "@/components/FlowDiagram";
import { motion } from "framer-motion";
import { Sparkles, Shield, Infinity as InfinityIcon, Target, Zap, Clock, Layers, CheckCircle2, TrendingUp } from "lucide-react";
import PremiumHero from "@/components/PremiumHero";
import Image from "next/image";

export default function Philosophy() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <Sparkles className="w-4 h-4 text-ember-500" />, text: "Our Principles" }}
        title="Philosophy"
        subtitle="Principles that guide how we build solutions on ecosystems."
        imageUrl="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=2000&auto=format&fit=crop"
        imageAlt="Philosophy"
      />

      {/* Why We Avoid Hype */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&auto=format&fit=crop"
            alt="Principles and values"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Principle 1</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why We Avoid Hype
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-12">
            <div className="space-y-6">
              <AnimatedParagraph delay={0.1}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  Hype is noise. It distracts from substance. It promises more than
                  it delivers. It optimizes for attention, not for truth.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.2}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  We build systems that handle money, teach medicine, and serve
                  hundreds of thousands of users. These systems cannot be built on
                  hype. They must be built on principles, on rigor, on truth.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.3}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  When we explain what we do, we explain it clearly. No buzzwords. No
                  jargon. No promises we cannot keep. Just clarity, precision, and
                  honesty.
                </p>
              </AnimatedParagraph>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-3xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center">
                    <Shield className="w-12 h-12 text-ember-500" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Substance", value: "✓", icon: CheckCircle2 },
                    { label: "Truth", value: "✓", icon: CheckCircle2 },
                    { label: "Hype", value: "✗", icon: Target },
                    { label: "Noise", value: "✗", icon: Target },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className={`p-4 rounded-xl border ${
                        item.value === "✓" 
                          ? "bg-card border-ember-500/30" 
                          : "bg-ivory-100 border-ink-muted/20"
                      } text-center`}
                    >
                      <div className="text-lg font-bold text-ink-primary mb-1">{item.value}</div>
                      <div className="text-sm text-ink-secondary">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </VisualDiagram>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30"
          >
            <p className="text-xl text-ink-primary text-center font-serif">
              Hype attracts attention. Substance earns trust. We choose substance.
            </p>
          </motion.div>
        </div>
      </section>

      <WavyDivider />

      {/* Why We Build Slowly */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&auto=format&fit=crop"
            alt="Building systems"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Principle 2</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why We Build Slowly But Correctly
              </h2>
            </div>
          </AnimatedText>

          <VisualDiagram variant="flow" className="rounded-architectural mb-12">
            <FlowDiagram
              steps={[
                {
                  title: "Features",
                  description: "Can be shipped quickly",
                  icon: <Zap className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Systems",
                  description: "Cannot be rushed",
                  icon: <Clock className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "We Choose",
                  description: "Systems, not features",
                  icon: <InfinityIcon className="w-6 h-6 text-ember-500" />,
                },
              ]}
            />
          </VisualDiagram>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Feature Approach",
                text: "When you build a feature, you optimize for speed. You ship, you iterate, you optimize. This works for many products, but not for the systems we build.",
                icon: Zap,
                border: "border-ink-muted/20",
              },
              {
                title: "System Approach",
                text: "When you build a system, you optimize for correctness. You think deeply, you design carefully, you build correctly. You move slowly because you move correctly.",
                icon: Clock,
                border: "border-ember-500/30",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className={`border-2 ${item.border} rounded-architectural h-full`}>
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30"
          >
            <p className="text-lg text-ink-secondary leading-relaxed text-center">
              A feature that ships quickly but breaks under load is not a feature we want. 
              A system that takes longer to build but works correctly at scale is a system we choose.
            </p>
          </motion.div>
        </div>
      </section>

      <WavyDivider />

      {/* Systems Over Features */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&auto=format&fit=crop"
            alt="Systems architecture"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Principle 3</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why Systems Over Features
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-12">
            <VisualDiagram variant="network" className="rounded-architectural">
              <div className="p-8">
                <div className="space-y-6">
                  {[
                    { label: "Feature", desc: "Button, form, workflow", icon: Zap },
                    { label: "System", desc: "Infrastructure, intelligence, principles", icon: Layers },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 }}
                      className="p-6 rounded-2xl bg-card border-2 border-ember-500/20"
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-ember-500" />
                        </div>
                        <h4 className="font-serif text-lg text-ink-primary">{item.label}</h4>
                      </div>
                      <p className="text-sm text-ink-secondary">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </VisualDiagram>
            <div className="space-y-6">
              <AnimatedParagraph delay={0.1}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  Features solve immediate problems. Systems solve fundamental
                  problems. We choose systems.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.2}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  A feature is a button, a form, a workflow. A system is the
                  infrastructure, the intelligence, the principles that make features
                  possible.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.3}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  When you build features, you optimize for the present. When you
                  build systems, you optimize for the future. Features become
                  obsolete. Systems evolve.
                </p>
              </AnimatedParagraph>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Infinity",
                text: "Not a collection of features. It is a system for managing financial relationships.",
                icon: TrendingUp,
              },
              {
                title: "MedAscend",
                text: "Not a collection of features. It is a system for medical education.",
                icon: Shield,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-6">
                      <item.icon className="w-6 h-6 text-ember-500" />
                    </div>
                    <h3 className="font-serif text-xl mb-3 text-ink-primary">{item.title}</h3>
                    <p className="text-ink-secondary">{item.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* Trust Is Designed */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&auto=format&fit=crop"
            alt="Trust and design"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Principle 4</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why Trust Is Designed, Not Claimed
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {[
              {
                title: "Infinity Trust",
                text: "When a financial advisor uses Infinity, they trust it because it works correctly, consistently, reliably. They trust it because every interaction is designed for clarity, every decision is logged for compliance, every feature is built for trust.",
                icon: Shield,
              },
              {
                title: "MedAscend Trust",
                text: "When a medical student uses MedAscend, they trust it because every answer is accurate, every source is verified, every response is grounded in truth. They trust it because we designed it to be trustworthy, not because we claimed it to be.",
                icon: CheckCircle2,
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30"
          >
            <p className="text-lg text-ink-secondary leading-relaxed text-center mb-6">
              Trust is not a marketing message. It is a design principle. It is
              built into the architecture, coded into the logic, designed into
              every interaction.
            </p>
            <p className="text-xl text-ink-primary text-center font-serif">
              We design trust. We don&apos;t claim it. We earn it through consistency,
              clarity, and competence. We build systems that are trustworthy by
              design, not by declaration.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
