"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Our Solutions" },
  { href: "/careers", label: "Careers" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/collaborations", label: "Collaborations" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Animated background glow behind navbar */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="fixed top-0 left-0 right-0 h-32 bg-gradient-to-r from-ember-500/5 via-gold-500/5 to-ember-500/5 blur-3xl -z-10"
        style={{ backgroundSize: "200% 200%" }}
      />
      
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-6 left-0 right-0 z-[100] px-6"
        style={{ position: 'fixed' }}
      >
      <nav className="max-w-6xl mx-auto">
        {/* Glassmorphic Pill-Shaped Navbar */}
        <div className="relative rounded-full backdrop-blur-xl bg-background/70 border border-ember-500/20 shadow-2xl shadow-ember-500/10 px-8 py-2">
          {/* Gradient glow effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-ember-500/5 via-transparent to-gold-500/5 pointer-events-none" />
          {/* Neural network pattern overlay */}
          <div className="absolute inset-0 rounded-full ai-grid opacity-30 pointer-events-none" />
          
          <div className="relative flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/" className="flex items-center">
                {/* Logo Size: Adjust h-8 (mobile) and md:h-10 (desktop) to change size */}
                {/* Common sizes: h-6 (24px), h-8 (32px), h-10 (40px), h-12 (48px), h-14 (56px) */}
                <Image
                  src="/images/logos/Ignis-long.png"
                  alt="Ignis Primus"
                  width={200}
                  height={80}
                  className="h-12 md:h-14 w-auto object-contain"
                  priority
                />
              </Link>
            </motion.div>
            
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "text-ember-500"
                          : "text-ink-secondary hover:text-ember-500"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="navbar-indicator"
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-ember-500/10 to-ember-600/10 border border-ember-500/20"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden text-ink-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu - Also pill shaped */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="mt-4 rounded-3xl backdrop-blur-xl bg-background/90 border border-ember-500/20 shadow-2xl shadow-ember-500/10 md:hidden overflow-hidden"
            >
              <div className="p-6 space-y-2">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-ember-500/10 to-ember-600/10 text-ember-500 border border-ember-500/20"
                            : "text-ink-secondary hover:text-ember-500 hover:bg-ember-500/5"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
    </>
  );
}
