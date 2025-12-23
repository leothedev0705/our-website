"use client";

import AnimatedText from "@/components/AnimatedText";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import WavyDivider from "@/components/WavyDivider";
import { motion } from "framer-motion";
import { Mail, MessageSquare, MapPin, Phone, Send, Linkedin, Twitter } from "lucide-react";
import VisualDiagram from "@/components/VisualDiagram";
import { useState } from "react";
import PremiumHero from "@/components/PremiumHero";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // You can add your form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      <PremiumHero
        badge={{ icon: <MessageSquare className="w-4 h-4 text-ember-500" />, text: "Get in Touch" }}
        title="Contact Us"
        subtitle="Whether you're interested in our solutions, partnerships, or careers, we'd love to hear from you."
        imageUrl="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=2000&auto=format&fit=crop"
        imageAlt="Contact us"
      />

      {/* Contact Methods */}
      <section className="relative py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Ways to Reach Us</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Let&apos;s Connect
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Mail,
                title: "Email",
                description: "For general inquiries and partnerships",
                contact: "hello@ignisprimus.com",
                link: "mailto:hello@ignisprimus.com",
              },
              {
                icon: MessageSquare,
                title: "Careers",
                description: "Interested in joining our team?",
                contact: "careers@ignisprimus.com",
                link: "mailto:careers@ignisprimus.com",
              },
              {
                icon: Phone,
                title: "Phone",
                description: "For urgent matters",
                contact: "+1 (555) 123-4567",
                link: "tel:+15551234567",
              },
            ].map((method, index) => (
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
                      <method.icon className="w-7 h-7 text-ember-500" />
                    </div>
                    <h3 className="font-serif text-xl mb-2 text-ink-primary">{method.title}</h3>
                    <p className="text-sm text-ink-secondary mb-4">{method.description}</p>
                    <a
                      href={method.link}
                      className="text-ember-500 hover:text-ember-700 font-medium transition-colors"
                    >
                      {method.contact}
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WavyDivider />

      {/* Contact Form */}
      <section className="relative py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">Send a Message</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                Get in Touch
              </h2>
              <p className="text-lg text-ink-secondary max-w-2xl mx-auto">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>
            </div>
          </AnimatedText>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-ember-500/20 rounded-architectural">
              <CardContent className="p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-ink-primary mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-architectural border-2 border-ember-500/20 bg-background text-ink-primary focus:border-ember-500 focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-ink-primary mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-architectural border-2 border-ember-500/20 bg-background text-ink-primary focus:border-ember-500 focus:outline-none transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-ink-primary mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-architectural border-2 border-ember-500/20 bg-background text-ink-primary focus:border-ember-500 focus:outline-none transition-colors"
                      placeholder="Your company (optional)"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-ink-primary mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-architectural border-2 border-ember-500/20 bg-background text-ink-primary focus:border-ember-500 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your inquiry..."
                    />
                  </div>
                  <div className="flex items-center justify-end">
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-ember-500 hover:bg-ember-700 text-ivory-50 px-8 py-6 text-lg"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <WavyDivider />

      {/* Additional Information */}
      <section className="relative py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <AnimatedText>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-px h-8 bg-ember-500" />
                <span className="text-xs font-semibold text-ember-500 uppercase tracking-wider">More Information</span>
                <div className="w-px h-8 bg-ember-500" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink-primary">
                What to Expect
              </h2>
            </div>
          </AnimatedText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Response Time",
                description: "We typically respond within 24-48 hours. For urgent matters, please call us directly.",
                icon: MessageSquare,
              },
              {
                title: "Partnerships",
                description: "Interested in partnering with us? We're always open to discussing how we can work together to build better solutions.",
                icon: Mail,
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
                    <p className="text-ink-secondary leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="relative py-16 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-ink-secondary mb-6">Follow us for updates</p>
            <div className="flex items-center justify-center gap-6">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/ignisprimus" },
                { icon: Twitter, label: "Twitter", href: "https://twitter.com/ignisprimus" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 rounded-2xl bg-ember-500/10 border-2 border-ember-500/30 flex items-center justify-center hover:border-ember-500/50 transition-colors"
                >
                  <social.icon className="w-6 h-6 text-ember-500" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

