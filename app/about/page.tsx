"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import WavyDivider from "@/components/WavyDivider";
import { Card, CardContent } from "@/components/ui/card";
import EcosystemDiagram from "@/components/EcosystemDiagram";
import VisualDiagram from "@/components/VisualDiagram";
import FlowDiagram from "@/components/FlowDiagram";
import { motion } from "framer-motion";
import { Sparkles, Flame, Network, Target, Infinity as InfinityIcon, TrendingUp } from "lucide-react";
import PremiumHero from "@/components/PremiumHero";
import Image from "next/image";

export default function About() {
  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <Flame className="w-4 h-4 text-ember-500" />, text: "First Fire" }}
        title="About Ignis Primus"
        subtitle="An AI-Applied Intelligence organization building solutions on ecosystems."
        imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=2000&auto=format&fit=crop"
        imageAlt="About Ignis Primus"
      />

      {/* First Fire Section with Visual */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&auto=format&fit=crop"
            alt="First Fire"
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
                  <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Origin</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-8 text-ink-primary">
                  First Fire
                </h2>
              </AnimatedText>
              <div className="space-y-6">
                <AnimatedParagraph delay={0.1}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    Ignis Primus means &quot;First Fire.&quot; It represents the moment when
                    something new begins—when AI-Applied Intelligence meets infrastructure,
                    when solutions emerge from ecosystems, when intelligence compounds across
                    platforms.
                  </p>
                </AnimatedParagraph>
                <AnimatedParagraph delay={0.2}>
                  <p className="text-lg text-ink-secondary leading-relaxed">
                    We are not a startup. We are not an accelerator. We are an AI-Applied
                    Intelligence organization that builds solutions on ecosystems—shared
                    intelligence, shared infrastructure, shared purpose.
                  </p>
                </AnimatedParagraph>
              </div>
            </div>
            <VisualDiagram variant="ecosystem" className="rounded-architectural">
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-3xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center overflow-hidden">
                    <Image
                      src="/images/sections/ignis Logo.png"
                      alt="Ignis Primus Logo"
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative col-span-3 h-32 rounded-2xl overflow-hidden group"
                  >
                    <Image
                      src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&auto=format&fit=crop"
                      alt="AI Models"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ember-900/80 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-ivory-50 text-xs font-semibold">AI Models</div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="relative h-24 rounded-xl overflow-hidden group"
                  >
                    <Image
                      src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&auto=format&fit=crop"
                      alt="Infrastructure"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ember-900/80 to-transparent" />
                    <div className="absolute bottom-1 left-1 text-ivory-50 text-[10px] font-semibold">Infrastructure</div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="relative h-24 rounded-xl overflow-hidden group"
                  >
                    <Image
                      src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&auto=format&fit=crop"
                      alt="Security"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ember-900/80 to-transparent" />
                    <div className="absolute bottom-1 left-1 text-ivory-50 text-[10px] font-semibold">Security</div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="relative h-24 rounded-xl overflow-hidden group"
                  >
                    <Image
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop"
                      alt="Intelligence"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ember-900/80 to-transparent" />
                    <div className="absolute bottom-1 left-1 text-ivory-50 text-[10px] font-semibold">Intelligence</div>
                  </motion.div>
                </div>
              </div>
            </VisualDiagram>
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* Why We Exist with Flow Diagram */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&auto=format&fit=crop"
            alt="Purpose and vision"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Purpose</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Why We Exist
              </h2>
            </div>
          </AnimatedText>
          
          <div className="space-y-12 mb-16">
            <AnimatedParagraph delay={0.1}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                Most technology companies build products. They ship features, chase
                metrics, optimize for growth. This works for many businesses, but
                not for the problems we solve.
              </p>
            </AnimatedParagraph>
            <AnimatedParagraph delay={0.2}>
              <p className="text-lg text-ink-secondary leading-relaxed text-center max-w-3xl mx-auto">
                We build solutions on ecosystems. Solutions that handle money with precision.
                Solutions that teach medicine with accuracy. Solutions that scale to hundreds of
                thousands of users without breaking. Solutions built on AI-Applied Intelligence
                ecosystems that regulators trust, doctors rely on, and engineers respect.
              </p>
            </AnimatedParagraph>
          </div>

          <VisualDiagram variant="flow" className="rounded-architectural mb-12">
            <FlowDiagram
              steps={[
                {
                  title: "Identify Problem",
                  description: "Real problems in finance, healthcare, education",
                  icon: <Target className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Build Ecosystem",
                  description: "Shared intelligence, infrastructure, principles",
                  icon: <Network className="w-6 h-6 text-ember-500" />,
                },
                {
                  title: "Create Solution",
                  description: "Solutions that compound intelligence",
                  icon: <InfinityIcon className="w-6 h-6 text-ember-500" />,
                },
              ]}
            />
          </VisualDiagram>
        </div>
      </section>

      <WavyDivider />

      {/* How We Operate with Ecosystem Diagram */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&auto=format&fit=crop"
            alt="Operations and systems"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Operations</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                How We Operate
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="space-y-6">
              <AnimatedParagraph delay={0.1}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  Every platform we build benefits from every other platform. When we
                  solve a problem in financial compliance, that solution informs our
                  healthcare platforms. When we build AI infrastructure for medical
                  education, that infrastructure strengthens our financial
                  intelligence systems.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.2}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  This isn&apos;t about efficiency. It&apos;s about inevitability. When you
                  build multiple platforms with shared principles, shared
                  infrastructure, and shared intelligence, each platform becomes
                  stronger than it could be alone.
                </p>
              </AnimatedParagraph>
              <AnimatedParagraph delay={0.3}>
                <p className="text-lg text-ink-secondary leading-relaxed">
                  We share AI models. We share infrastructure patterns. We share
                  design systems. We share knowledge. This is how systems compound.
                </p>
              </AnimatedParagraph>
            </div>
            <VisualDiagram variant="network" className="rounded-architectural">
              <EcosystemDiagram />
            </VisualDiagram>
          </div>

          {/* Shared Components Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "AI Models", desc: "Shared intelligence across platforms", icon: Sparkles },
              { title: "Infrastructure", desc: "Scalable, reliable, secure", icon: Network },
              { title: "Design Systems", desc: "Consistent, trusted, timeless", icon: Target },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 border-ember-500/20 rounded-architectural h-full hover:border-ember-500/40 transition-all">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mb-6">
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

      {/* Long-Term Vision */}
      <section className="relative py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Vision</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Long-Term Vision
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {[
              {
                title: "Decades, Not Quarters",
                text: "We think in decades, not quarters. Every system we design is built to outlast trends, outlast teams, and outlast expectations.",
                icon: InfinityIcon,
              },
              {
                title: "Depth Over Speed",
                text: "This means we move slowly. We build correctly. We prioritize depth over speed, clarity over noise, systems over features.",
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

          <AnimatedParagraph delay={0.3}>
            <div className="p-8 rounded-architectural bg-gradient-to-br from-ember-500/10 to-ember-500/5 border-2 border-ember-500/30">
              <p className="text-lg text-ink-secondary leading-relaxed text-center">
                Ten years from now, the platforms we build today will still be
                serving users, still be handling money, still be teaching medicine.
                They will have evolved, but their foundations will remain. This is
                the standard we hold ourselves to.
              </p>
            </div>
          </AnimatedParagraph>

          <AnimatedParagraph delay={0.4}>
            <p className="text-xl text-ink-primary text-center mt-12 font-serif">
              Ignis Primus is not a company that builds products. It is a venture
              studio that builds systems. Systems that think. Systems that last.
              Systems that matter.
            </p>
          </AnimatedParagraph>
        </div>
      </section>
    </div>
  );
}
