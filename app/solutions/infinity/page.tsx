"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import WavyDivider from "@/components/WavyDivider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StaggerChildren from "@/components/StaggerChildren";
import VisualDiagram from "@/components/VisualDiagram";
import FlowDiagram from "@/components/FlowDiagram";
import { motion } from "framer-motion";
import { TrendingUp, Users, Shield, Zap, CheckCircle2, BarChart3, FileText, Bot } from "lucide-react";
import PremiumHero from "@/components/PremiumHero";
import Image from "next/image";

export default function Infinity() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <TrendingUp className="w-4 h-4 text-ember-500" />, text: "Financial Intelligence Platform" }}
        title="Infinity"
        subtitle="Distributor CRM and financial intelligence platform built on our AI-Applied Intelligence ecosystem."
        imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=2000&auto=format&fit=crop"
        imageAlt="Financial intelligence"
      />

      {/* Who It Is For with Visual */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&auto=format&fit=crop"
            alt="Financial services"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <AnimatedText>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-px h-8 bg-ember-500" />
                  <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Audience</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-8 text-ink-primary">
                  Who It Is For
                </h2>
              </AnimatedText>
              <div className="space-y-6">
                <AnimatedParagraph delay={0.1}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    Infinity serves mutual fund distributors (MFDs) and financial
                    advisors who manage client relationships, portfolios, and compliance
                    requirements at scale.
                  </p>
                </AnimatedParagraph>
                <AnimatedParagraph delay={0.2}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    These are professionals who handle money for thousands of clients.
                    They need systems that are reliable, compliant, and intelligent—not
                    flashy or experimental.
                  </p>
                </AnimatedParagraph>
              </div>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Users, label: "MFDs", count: "1000+" },
                    { icon: TrendingUp, label: "Advisors", count: "5000+" },
                    { icon: BarChart3, label: "Portfolios", count: "50K+" },
                    { icon: Shield, label: "Compliance", count: "100%" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="p-6 rounded-2xl bg-card border border-ember-500/20 text-center"
                    >
                      <item.icon className="w-8 h-8 text-ember-500 mx-auto mb-3" />
                      <div className="text-2xl font-bold text-ink-primary mb-1">{item.count}</div>
                      <div className="text-sm text-ink-secondary">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </VisualDiagram>
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* Problems It Solves */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&auto=format&fit=crop"
            alt="Problems solved"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Problems</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Problems It Solves
              </h2>
            </div>
          </AnimatedText>

          <div className="space-y-8 mb-16">
            <AnimatedParagraph delay={0.1}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                Financial advisors and MFDs operate in a complex ecosystem. They
                manage client relationships across multiple funds, track compliance
                requirements, handle documentation, and need to make informed
                decisions quickly.
              </p>
            </AnimatedParagraph>
            <AnimatedParagraph delay={0.2}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                Traditional CRM systems are built for sales, not for financial
                services. They don&apos;t understand compliance. They don&apos;t understand
                client lifecycles in finance. They don&apos;t understand the gravity of
                handling money.
              </p>
            </AnimatedParagraph>
          </div>

          <VisualDiagram variant="flow" className="rounded-architectural">
            <FlowDiagram
              steps={[
                {
                  title: "Traditional CRM",
                  description: "Built for sales, not finance",
                  icon: <FileText className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Infinity Solution",
                  description: "Built for financial services",
                  icon: <CheckCircle2 className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Trust & Compliance",
                  description: "Designed for long-term relationships",
                  icon: <Shield className="w-6 h-6 text-ember-500" />,
                },
              ]}
            />
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* Capabilities */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&auto=format&fit=crop"
            alt="Capabilities"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Capabilities</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Platform Capabilities
              </h2>
            </div>
          </AnimatedText>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "CRM",
                description: "A customer relationship management system designed for financial services. Tracks client portfolios, interactions, and relationships with the precision required for regulatory compliance.",
                icon: Users,
              },
              {
                title: "Client Lifecycle",
                description: "Manages the entire client journey from onboarding to ongoing relationship management. Every touchpoint is logged, every interaction is tracked, every requirement is met.",
                icon: BarChart3,
              },
              {
                title: "AI Financial Assistant",
                description: "Voice and text-based AI assistant that understands financial services. Answers questions about funds, compliance, client portfolios, and regulatory requirements. Built with zero tolerance for hallucination—every response is grounded in fact.",
                icon: Bot,
              },
              {
                title: "Task & Touchpoint Automation",
                description: "Automates routine tasks and ensures no client touchpoint is missed. Compliance deadlines, follow-ups, documentation requirements—all handled automatically, all logged correctly.",
                icon: Zap,
              },
              {
                title: "Compliance-Aware Design",
                description: "Every feature is designed with compliance in mind. Audit trails, documentation requirements, regulatory reporting—all built into the system, not added as an afterthought.",
                icon: Shield,
              },
            ].map((capability, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full hover:border-ember-500/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center">
                        <capability.icon className="w-6 h-6 text-ember-500" />
                      </div>
                      <CardTitle className="text-2xl text-ink-primary">{capability.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-ink-secondary leading-relaxed">
                      {capability.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <WavyDivider />

      {/* Philosophy */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&auto=format&fit=crop"
            alt="Philosophy"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Philosophy</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Trust-First Fintech
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {[
              {
                title: "Not a Product",
                text: "Infinity is not a fintech product. It is a financial services platform. The difference is trust.",
                icon: Shield,
              },
              {
                title: "Designed for Trust",
                text: "Fintech products optimize for growth, engagement, and virality. Financial services platforms optimize for trust, compliance, and long-term relationships.",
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

          <AnimatedParagraph delay={0.3}>
            <div className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30">
              <p className="text-lg text-ink-secondary leading-relaxed text-center">
                Infinity is designed to be calm, boring, and brutally intelligent.
                It doesn&apos;t need to be exciting—it needs to be reliable. It doesn&apos;t
                need to be flashy—it needs to be correct. It doesn&apos;t need to be
                viral—it needs to be trusted.
              </p>
            </div>
          </AnimatedParagraph>
        </div>
      </section>
    </div>
  );
}

