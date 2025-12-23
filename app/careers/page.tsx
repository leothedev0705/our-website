"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import { Button } from "@/components/ui/button";
import WavyDivider from "@/components/WavyDivider";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import StaggerChildren from "@/components/StaggerChildren";
import VisualDiagram from "@/components/VisualDiagram";
import FlowDiagram from "@/components/FlowDiagram";
import { Download, Brain, Palette, Cloud, Target, Zap, Shield, Users } from "lucide-react";
import Link from "next/link";
import PremiumHero from "@/components/PremiumHero";

export default function Careers() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <Users className="w-4 h-4 text-ember-500" />, text: "Join the Team" }}
        title="Careers"
        subtitle="We don't hire to fill roles. We invite people to build systems that matter."
        imageUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=2000&auto=format&fit=crop"
        imageAlt="Careers"
      />

      {/* Introduction with Visual */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <AnimatedText>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-px h-8 bg-ember-500" />
                  <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Who We Are</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-8 text-ink-primary">
                  Solution Builders
                </h2>
              </AnimatedText>
              <div className="space-y-6">
                <AnimatedParagraph delay={0.1}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    We are solution builders, not product makers. We work on hard
                    problems in industries where mistakes have real consequences. We
                    value depth over speed, clarity over noise, systems over features.
                  </p>
                </AnimatedParagraph>
                <AnimatedParagraph delay={0.2}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    If you&apos;re looking for a place to ship features quickly, optimize for
                    growth, or chase metrics, this is not that place. If you&apos;re looking
                    for a place to build systems that think, design platforms that
                    last, and solve problems that matter, we should talk.
                  </p>
                </AnimatedParagraph>
              </div>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Target, label: "Hard Problems", color: "text-ember-500" },
                    { icon: Shield, label: "Real Impact", color: "text-ember-500" },
                    { icon: Zap, label: "Systems Thinking", color: "text-ember-500" },
                    { icon: Brain, label: "Deep Work", color: "text-ember-500" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="p-6 rounded-2xl bg-card border border-ember-500/20 text-center"
                    >
                      <item.icon className={`w-8 h-8 ${item.color} mx-auto mb-3`} />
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
                  description: "Real problems in finance, healthcare, education",
                  icon: <Target className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Build Solution",
                  description: "On ecosystems, not as products",
                  icon: <Brain className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Impact Lives",
                  description: "Systems that matter, that last",
                  icon: <Shield className="w-6 h-6 text-ember-500" />,
                },
              ]}
            />
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* Machine Learning Engineer */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <AnimatedText>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Role 1</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
                Machine Learning Engineer
              </h2>
            </AnimatedText>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button variant="outline" size="sm" asChild className="border-ember-500/30 text-ember-500 hover:bg-ember-500/10">
                <Link
                  href="/jobs/machine-learning-engineer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </Link>
              </Button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-ember-500" />
                </div>
                <h3 className="font-serif text-lg mb-2 text-ink-primary">The Mission</h3>
                <p className="text-sm text-ink-secondary">
                  Build AI systems that power Infinity and MedAscend. Specialized, domain-specific AI that must be accurate, reliable, and trustworthy.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-ember-500" />
                </div>
                <h3 className="font-serif text-lg mb-2 text-ink-primary">Problems You Solve</h3>
                <ul className="text-sm text-ink-secondary space-y-1">
                  <li>• Zero-hallucination AI</li>
                  <li>• Financial intelligence</li>
                  <li>• Built for enterprise scale</li>
                  <li>• Verified sources only</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-ember-500" />
                </div>
                <h3 className="font-serif text-lg mb-2 text-ink-primary">Expectations</h3>
                <p className="text-sm text-ink-secondary">
                  Depth, not breadth. Rigor, not speed. Zero tolerance for errors. This role is for builders of intelligence systems.
                </p>
              </CardContent>
            </Card>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30"
          >
            <p className="text-lg text-ink-secondary leading-relaxed text-center">
              You will work on Infinity, our financial intelligence platform, and MedAscend, our medical education platform. 
              Both require AI systems built with rigor, precision, and zero tolerance for errors.
            </p>
          </motion.div>
        </div>
      </section>

      <WavyDivider />

      {/* UI/UX Designer */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <AnimatedText>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Role 2</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
                UI/UX Designer
              </h2>
            </AnimatedText>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button variant="outline" size="sm" asChild className="border-ember-500/30 text-ember-500 hover:bg-ember-500/10">
                <Link
                  href="/jobs/ui-ux-designer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </Link>
              </Button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl mb-4 text-ink-primary">The Mission</h3>
                <p className="text-ink-secondary leading-relaxed">
                  Design trust in high-stakes financial systems. Work on Infinity, where advisors manage money for thousands of clients. 
                  Your designs must be calm, clear, and brutally intelligent.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl mb-4 text-ink-primary">What You Will Design</h3>
                <p className="text-ink-secondary leading-relaxed">
                  Interfaces for financial advisors who need to understand complex information quickly, make decisions with
                  confidence, and maintain compliance at all times. You will design for money, not for aesthetics.
                </p>
              </div>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center">
                    <Palette className="w-10 h-10 text-ember-500" />
                  </div>
                </div>
                <div className="space-y-4">
                  {["Calm", "Clear", "Intelligent", "Trusted"].map((principle, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="p-4 rounded-xl bg-card border border-ember-500/20 text-center"
                    >
                      <span className="text-sm font-medium text-ink-primary">{principle}</span>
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
            <p className="text-lg text-ink-secondary leading-relaxed text-center">
              Our design philosophy is calm, boring, and brutally intelligent. We don&apos;t need flashy animations. 
              We need clarity, hierarchy, and trust. This is not a Dribbble role. This is a role for designers who
              understand that in financial services, design is not about looking good—it&apos;s about being correct, being clear, and being trusted.
            </p>
          </motion.div>
        </div>
      </section>

      <WavyDivider />

      {/* Cloud Architect Intern */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <AnimatedText>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Role 3</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
                Cloud Architect Intern
              </h2>
            </AnimatedText>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button variant="outline" size="sm" asChild className="border-ember-500/30 text-ember-500 hover:bg-ember-500/10">
                <Link
                  href="/jobs/cloud-architect-intern.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </Link>
              </Button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-4">
                  <Cloud className="w-6 h-6 text-ember-500" />
                </div>
                <h3 className="font-serif text-lg mb-2 text-ink-primary">The Mission</h3>
                <p className="text-sm text-ink-secondary">
                  Learn to build production-grade systems at scale. Work on real infrastructure that serves real users. Handle real responsibility from day one.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-ember-500" />
                </div>
                <h3 className="font-serif text-lg mb-2 text-ink-primary">What You Build</h3>
                <p className="text-sm text-ink-secondary">
                  Infrastructure that powers Infinity and MedAscend. Production systems that must be reliable, scalable, and secure. Systems that cannot fail.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-ember-500" />
                </div>
                <h3 className="font-serif text-lg mb-2 text-ink-primary">What We Expect</h3>
                <p className="text-sm text-ink-secondary">
                  Learn quickly, think deeply, take ownership. Understand that infrastructure is about building systems that last. Care about reliability, security, and scale.
                </p>
              </CardContent>
            </Card>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30"
          >
            <p className="text-lg text-ink-secondary leading-relaxed text-center">
              This is an internship, but it&apos;s not a junior role. You will work on systems that matter. 
              You will learn from engineers who build systems that last. You will grow faster than you thought possible.
            </p>
          </motion.div>
        </div>
      </section>

      <WavyDivider />

      {/* CTA */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedText>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 text-ink-primary">
              Build Systems That Matter
            </h2>
          </AnimatedText>
          <AnimatedParagraph delay={0.2}>
            <p className="text-xl text-ink-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
              If this resonates, reach out. We&apos;re looking for people who think in
              systems, not features. People who value depth over speed, clarity over
              noise, systems over products.
            </p>
          </AnimatedParagraph>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button size="lg" asChild className="text-lg px-8 py-6 bg-ember-500 hover:bg-ember-700 text-ivory-50">
              <a href="mailto:careers@ignisprimus.com">Reach out</a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
