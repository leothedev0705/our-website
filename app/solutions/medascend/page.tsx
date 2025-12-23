"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import WavyDivider from "@/components/WavyDivider";
import { Card, CardContent } from "@/components/ui/card";
import VisualDiagram from "@/components/VisualDiagram";
import FlowDiagram from "@/components/FlowDiagram";
import StaggerChildren from "@/components/StaggerChildren";
import { motion } from "framer-motion";
import { Brain, Shield, BookOpen, Users, CheckCircle2, Zap, GraduationCap, Stethoscope } from "lucide-react";
import PremiumHero from "@/components/PremiumHero";
import Image from "next/image";

export default function MedAscend() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <Stethoscope className="w-4 h-4 text-ember-500" />, text: "Medical Education Platform" }}
        title="MedAscend"
        subtitle="NEET PG AI platform with zero-hallucination medical AI built on our AI-Applied Intelligence ecosystem."
        imageUrl="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=2000&auto=format&fit=crop"
        imageAlt="Medical education"
      />

      {/* What MedAscend Is with Visual */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop"
            alt="Medical education"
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
                  <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Platform</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-8 text-ink-primary">
                  What MedAscend Is
                </h2>
              </AnimatedText>
              <div className="space-y-6">
                <AnimatedParagraph delay={0.1}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    MedAscend is an AI-powered platform for medical education,
                    specifically designed for NEET PG preparation. It provides
                    personalized tutoring, question answering, and learning support for
                    medical students preparing for one of the most competitive
                    examinations in India.
                  </p>
                </AnimatedParagraph>
                <AnimatedParagraph delay={0.2}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    Unlike general-purpose AI systems, MedAscend is built with
                    zero-tolerance for hallucination. Every response is grounded in
                    medical textbooks, peer-reviewed sources, and established medical
                    knowledge. When a student asks a question, they receive an accurate
                    answer—not a confident guess.
                  </p>
                </AnimatedParagraph>
              </div>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-3xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center">
                    <Brain className="w-12 h-12 text-ember-500" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: BookOpen, label: "Textbooks", count: "100+" },
                    { icon: GraduationCap, label: "Scale", count: "Enterprise" },
                    { icon: Shield, label: "Accuracy", count: "100%" },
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
                      <div className="text-xl font-bold text-ink-primary mb-1">{item.count}</div>
                      <div className="text-xs text-ink-secondary">{item.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </VisualDiagram>
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* Zero-Hallucination with Flow */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop"
            alt="Zero hallucination"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Accuracy</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Zero-Hallucination Medical AI
              </h2>
            </div>
          </AnimatedText>

          <div className="space-y-8 mb-16">
            <AnimatedParagraph delay={0.1}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                Medical education cannot tolerate errors. A student learning about
                drug interactions, disease pathology, or treatment protocols must
                receive information that is factually correct, not approximately
                correct.
              </p>
            </AnimatedParagraph>
            <AnimatedParagraph delay={0.2}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                MedAscend&apos;s AI systems are trained and fine-tuned specifically for
                medical education. They are constrained to respond only from
                verified sources. They are designed to say &quot;I don&apos;t know&quot; rather
                than provide a confident but incorrect answer.
              </p>
            </AnimatedParagraph>
          </div>

          <VisualDiagram variant="flow" className="rounded-architectural">
            <FlowDiagram
              steps={[
                {
                  title: "Question Asked",
                  description: "Student asks medical question",
                  icon: <Brain className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Source Verification",
                  description: "AI checks verified sources only",
                  icon: <Shield className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Accurate Answer",
                  description: "Grounded response or 'I don't know'",
                  icon: <CheckCircle2 className="w-6 h-6 text-ember-500" />,
                },
              ]}
            />
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* Nineteen Tutors */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop"
            alt="Specialized tutors"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Specialization</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Nineteen Subject-Specific AI Tutors
              </h2>
            </div>
          </AnimatedText>

          <div className="space-y-8 mb-12">
            <AnimatedParagraph delay={0.1}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                Medical education is not monolithic. A student studying
                cardiology requires different knowledge, different context, and
                different expertise than a student studying neurology or
                orthopedics.
              </p>
            </AnimatedParagraph>
            <AnimatedParagraph delay={0.2}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                MedAscend provides nineteen specialized AI tutors, each trained on
                the specific textbooks, research, and knowledge base relevant to
                that subject. Each tutor understands the nuances, the terminology,
                and the context of its domain.
              </p>
            </AnimatedParagraph>
          </div>

          <VisualDiagram variant="network" className="rounded-architectural">
            <div className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  "Cardiology", "Neurology", "Orthopedics", "Pediatrics",
                  "Surgery", "Medicine", "Gynecology", "Psychiatry",
                  "Radiology", "Pathology", "Pharmacology", "Anatomy",
                  "Physiology", "Biochemistry", "Microbiology", "Forensic",
                  "Community", "Ophthalmology", "ENT"
                ].slice(0, 12).map((subject, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 rounded-xl bg-card border border-ember-500/20 text-center hover:border-ember-500/40 transition-colors"
                  >
                    <div className="text-sm font-medium text-ink-primary">{subject}</div>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ember-500/10 border border-ember-500/30">
                  <span className="text-sm font-semibold text-ember-500">+ 7 More Specialized Tutors</span>
                </div>
              </div>
            </div>
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* Textbook-Grounded */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop"
            alt="Textbook grounded"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Transparency</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Textbook-Grounded Responses
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Verified Sources",
                desc: "Every response traces back to established medical textbooks",
                icon: BookOpen,
              },
              {
                title: "Peer-Reviewed",
                desc: "All information from peer-reviewed medical literature",
                icon: Shield,
              },
              {
                title: "Traceable",
                desc: "Students can verify every answer's source",
                icon: CheckCircle2,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full">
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

          <AnimatedParagraph delay={0.3}>
            <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
              This transparency is not just about trust—it&apos;s about education. When
              a student understands where information comes from, they understand
              how to evaluate it, how to apply it, and how to build upon it.
            </p>
          </AnimatedParagraph>
        </div>
      </section>

      <WavyDivider />

      {/* Scale Readiness */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop"
            alt="Scale readiness"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Scale</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Scale Readiness
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {[
              {
                title: "Production System",
                text: "This is not a prototype. This is not a proof of concept. This is a production system that must work correctly for every student, every time, at any scale.",
                icon: Zap,
              },
              {
                title: "Built to Last",
                text: "When hundreds of thousands of students depend on a platform for their medical education, that platform must be built to last. It must be built correctly. It must be built with the same rigor that medical education demands.",
                icon: Shield,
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

          <VisualDiagram variant="ecosystem" className="rounded-architectural">
            <div className="p-8">
              <div className="flex items-center justify-center gap-8">
                {[
                  { label: "Scale", value: "Enterprise", icon: Users },
                  { label: "Uptime", value: "99.9%", icon: Zap },
                  { label: "Accuracy", value: "100%", icon: CheckCircle2 },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon className="w-8 h-8 text-ember-500 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-ink-primary mb-2">{stat.value}</div>
                    <div className="text-sm text-ink-secondary">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* Why It Matters */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop"
            alt="Impact"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Impact</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why It Matters
              </h2>
            </div>
          </AnimatedText>

          <AnimatedParagraph delay={0.1}>
            <div className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30 mb-8">
              <p className="text-lg text-ink-secondary leading-relaxed text-center">
                Medical education shapes the future of healthcare. The students who
                learn from MedAscend today will be the doctors treating patients
                tomorrow. The accuracy of their education directly impacts the
                quality of care they will provide.
              </p>
            </div>
          </AnimatedParagraph>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Zero Tolerance",
                text: "This is why we built MedAscend with zero tolerance for hallucination. This is why we built it with subject-specific expertise.",
                icon: Shield,
              },
              {
                title: "Built to Scale",
                text: "This is why we built it to scale. Because medical education matters. Because accuracy matters. Because the future of healthcare depends on the quality of education today.",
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

