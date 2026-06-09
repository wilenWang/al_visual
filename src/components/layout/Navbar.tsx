"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, List, X } from "@phosphor-icons/react";
import Link from "next/link";

const navLinks = [
  { label: "首页", href: "/" },
  { label: "题目列表", href: "/problems" },
  { label: "可视化", href: "/visualize" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating pill navbar */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-40"
      >
        <div className="flex items-center gap-1 rounded-full bg-white/[0.04] backdrop-blur-2xl border border-white/[0.06] px-2 py-2 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.4)]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full hover:bg-white/[0.06] transition-colors duration-300"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <Code weight="bold" className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-text-primary">
              AlgoViz
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/[0.06] transition-colors"
          >
            {isOpen ? (
              <X weight="bold" className="w-4 h-4 text-text-secondary" />
            ) : (
              <List weight="bold" className="w-4 h-4 text-text-secondary" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-black/80 backdrop-blur-3xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ y: 48, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 48, opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    delay: i * 0.08,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-semibold tracking-tight text-text-primary hover:text-emerald-400 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
