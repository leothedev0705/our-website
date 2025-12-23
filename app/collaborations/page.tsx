"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import WavyDivider from "@/components/WavyDivider";
import { motion } from "framer-motion";
import { Target, Zap, Globe, Lightbulb, Handshake, Network, Sparkles } from "lucide-react";
import VisualDiagram from "@/components/VisualDiagram";
import FlowDiagram from "@/components/FlowDiagram";
import Link from "next/link";
import PremiumHero from "@/components/PremiumHero";

export default function Collaborations() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <Handshake className="w-4 h-4 text-ember-500" />, text: "Problem Solvers" }}
        title="Collaborations"
        subtitle="We are problem solvers. Building solutions across every domain imaginable, using technology to change the environment and reality of all domains."
        imageUrl="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=2000&auto=format&fit=crop"
        imageAlt="Collaboration"
      />

      {/* What We Do */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Our Mission</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                We Solve Problems
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="space-y-6">
              <AnimatedParagraph delay={0.1}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  Individuals and organizations are open to give us problems to solve that exist in different niches. 
                  We are always looking to solve niche problems in each and every domain.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.2}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  We use technology to change the environment and reality of all domains. Building solutions across 
                  each and every domain imaginable, we are open to collaborate and create solutions in unexplored areas.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.3}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  <span className="font-semibold text-ink-primary">We are problem solvers.</span> Not just in finance 
                  or healthcare, but across every domain where technology can make a meaningful impact.
                </p>
              </AnimatedParagraph>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-3xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center">
                    <Target className="w-12 h-12 text-ember-500" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Globe, label: "All Domains" },
                    { icon: Lightbulb, label: "Innovation" },
                    { icon: Zap, label: "Technology" },
                    { icon: Network, label: "Solutions" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="p-4 rounded-2xl bg-card border border-ember-500/20 text-center"
                    >
                      <item.icon className="w-6 h-6 text-ember-500 mx-auto mb-2" />
                      <div className="text-sm font-medium text-ink-primary">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </VisualDiagram>
          </div>

          <VisualDiagram variant="flow" className="rounded-architectural">
            <FlowDiagram
              steps={[
                {
                  title: "Identify Problem",
                  description: "Niche problems across any domain",
                  icon: <Target className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Collaborate",
                  description: "Work together to understand context",
                  icon: <Handshake className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Build Solution",
                  description: "Create technology-driven solutions",
                  icon: <Zap className="w-6 h-6 text-ember-500" />,
                },
              ]}
            />
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* Domains We Work In */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Domains</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Every Domain Imaginable
              </h2>
              <p className="text-lg text-ink-secondary max-w-2xl mx-auto">
                We&apos;re open to solving problems in any domain where technology can create meaningful change.
              </p>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Finance", icon: Target, desc: "Financial intelligence and compliance" },
              { title: "Healthcare", icon: Target, desc: "Medical education and diagnostics" },
              { title: "Education", icon: Target, desc: "Learning platforms and systems" },
              { title: "Agriculture", icon: Target, desc: "Farming and food systems" },
              { title: "Energy", icon: Target, desc: "Renewable and sustainable energy" },
              { title: "Transportation", icon: Target, desc: "Logistics and mobility" },
              { title: "Retail", icon: Target, desc: "Commerce and customer experience" },
              { title: "Manufacturing", icon: Target, desc: "Production and supply chains" },
            ].map((domain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full hover:border-ember-500/40 transition-all">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mx-auto mb-4">
                      <domain.icon className="w-6 h-6 text-ember-500" />
                    </div>
                    <h3 className="font-serif text-lg mb-2 text-ink-primary">{domain.title}</h3>
                    <p className="text-sm text-ink-secondary">{domain.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
            
            {/* And many more card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-2 border-ember-500/30 border-dashed rounded-architectural hover:border-ember-500/50 transition-all h-full bg-gradient-to-br from-ember-500/5 to-transparent">
                <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full min-h-[160px]">
                  <Sparkles className="w-10 h-10 text-ember-500 mb-3 animate-pulse" />
                  <h3 className="font-serif text-xl mb-2 text-ink-primary">And many more...</h3>
                  <p className="text-sm text-ink-secondary italic">We go berserk across every domain</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* How It Works */}
      <section className="relative py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Process</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                How Collaborations Work
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Share Your Problem",
                description: "Tell us about the niche problem you're facing. No domain is too specific, no challenge too complex.",
                icon: Target,
              },
              {
                step: "02",
                title: "We Analyze & Design",
                description: "Our team analyzes the problem, understands the domain context, and designs a solution using our AI-Applied Intelligence ecosystem.",
                icon: Lightbulb,
              },
              {
                step: "03",
                title: "Build & Deploy",
                description: "We build the solution on our ecosystem, ensuring it scales, lasts, and creates real impact in your domain.",
                icon: Zap,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-ember-500" />
                      </div>
                      <span className="text-4xl font-serif text-ember-500/30">{item.step}</span>
                    </div>
                    <h3 className="font-serif text-2xl mb-4 text-ink-primary">{item.title}</h3>
                    <p className="text-ink-secondary leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-ember-900 via-ember-800 to-obsidian-900 text-ivory-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10opacity-20" />
        {/* Animated gradient orbs for dark mode */}
        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-ember-500/20 rounded-full blur-3xlblock hidden"
        />
        <motion.div
          animate={{
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-gold-500/15 rounded-full blur-3xlblock hidden"
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center z-10">
          <AnimatedText>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 text-ink-primary">
              Ready to Solve Problems Together?
            </h2>
          </AnimatedText>
          <AnimatedParagraph delay={0.2}>
            <p className="text-xl text-ivory-200 mb-12 max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re an individual with a unique challenge or an organization facing complex problems, 
              we&apos;re here to build solutions that matter. Let&apos;s change the reality of your domain together.
            </p>
          </AnimatedParagraph>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" asChild className="text-lg px-8 py-6 bg-ember-500 hover:bg-ember-700 text-ivory-50 bg-gradient-to-r from-ember-500 to-ember-600 shadow-2xl shadow-ember-500/30">
              <Link href="/contact">Start a Collaboration</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 border-ivory-200/50 text-ivory-50 hover:bg-ivory-200/20 bg-obsidian-900/60 backdrop-blur-sm font-semibold shadow-lg">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

