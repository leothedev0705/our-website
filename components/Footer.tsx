"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Mail, Linkedin, Twitter, Github, ArrowRight, Brain, Target, Zap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-ember-500/20 mt-32 overflow-hidden">
      {/* AI Grid Background */}
      <div className="absolute inset-0 ai-grid opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-ember-500/5" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ember-500 to-ember-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-ivory-50" />
              </div>
              <h3 className="font-serif text-2xl text-ink-primary smart-gradient">Ignis Primus</h3>
            </div>
            <p className="text-ink-secondary leading-relaxed mb-6 max-w-sm">
              AI-Applied Intelligence organization building solutions on ecosystems. 
              First fire, infinite intelligence.
            </p>
            
            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { icon: Brain, label: "AI-Powered", value: "100%" },
                { icon: Target, label: "Domains", value: "∞" },
                { icon: Zap, label: "Intelligence", value: "Shared" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05 }}
                  className="p-3 rounded-2xl bg-gradient-to-br from-ember-500/5 to-ember-500/10 border border-ember-500/20"
                >
                  <stat.icon className="w-5 h-5 text-ember-500 mb-1" />
                  <div className="text-xs font-semibold text-ink-primary">{stat.value}</div>
                  <div className="text-xs text-ink-secondary">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Mail, href: "/contact", label: "Email" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Github, href: "#", label: "GitHub" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-ember-500/10 border border-ember-500/20 flex items-center justify-center text-ember-500 hover:bg-ember-500 hover:text-ivory-50 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Solutions Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-serif text-lg font-semibold text-ink-primary mb-4">Our Solutions</h4>
            <ul className="space-y-3">
              {[
                { href: "/solutions", label: "All Solutions" },
                { href: "/solutions/infinity", label: "Infinity" },
                { href: "/solutions/medascend", label: "MedAscend" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-ink-secondary hover:text-ember-500 transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-serif text-lg font-semibold text-ink-primary mb-4">Company</h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/philosophy", label: "Philosophy" },
                { href: "/careers", label: "Careers" },
                { href: "/collaborations", label: "Collaborations" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-ink-secondary hover:text-ember-500 transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-serif text-lg font-semibold text-ink-primary mb-4">Resources</h4>
            <ul className="space-y-3">
              {[
                { href: "/contact", label: "Contact" },
                { href: "#", label: "Privacy Policy" },
                { href: "#", label: "Terms of Service" },
                { href: "#", label: "Documentation" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-ink-secondary hover:text-ember-500 transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mb-12 p-8 rounded-3xl bg-gradient-to-r from-ember-500/10 via-ember-500/5 to-gold-500/10 border border-ember-500/20"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="font-serif text-2xl font-semibold text-ink-primary mb-3">Stay Updated</h4>
            <p className="text-ink-secondary mb-6">Get insights on AI, our solutions, and the future of intelligent systems.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-6 py-3 rounded-full border border-ember-500/30 bg-background/50 backdrop-blur-sm focus:outline-none focus:border-ember-500 transition-colors text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-ember-500 to-ember-700 text-ivory-50 font-semibold text-sm hover:shadow-xl hover:shadow-ember-500/30 transition-all"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-ember-500/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-ink-secondary">
            © {currentYear} Ignis Primus. Building the future with AI-Applied Intelligence.
          </p>
          <div className="flex items-center gap-2 text-sm text-ink-secondary">
            <span>Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            >
              <Sparkles className="w-4 h-4 text-ember-500" />
            </motion.span>
            <span>and Intelligence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
