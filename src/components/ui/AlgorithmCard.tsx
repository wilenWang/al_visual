"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  type Icon,
} from "@phosphor-icons/react";

interface AlgorithmCardProps {
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  icon: Icon;
  href: string;
  index: number;
}

const difficultyColor = {
  Easy: "text-emerald-400 bg-emerald-500/10",
  Medium: "text-amber-400 bg-amber-500/10",
  Hard: "text-rose-400 bg-rose-500/10",
};

export default function AlgorithmCard({
  title,
  description,
  difficulty,
  icon: Icon,
  href,
  index,
}: AlgorithmCardProps) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: index * 0.1,
      }}
    >
      <Link href={href} className="group block">
        {/* Double-Bezel outer shell */}
        <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06] transition-all duration-500 group-hover:bg-white/[0.06] group-hover:ring-white/[0.1]">
          {/* Inner core */}
          <div className="relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
            {/* Subtle gradient glow on hover */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-emerald-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative flex flex-col gap-5">
              {/* Icon + Difficulty */}
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
                  <Icon weight="bold" className="w-5 h-5 text-emerald-400" />
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide uppercase ${difficultyColor[difficulty]}`}
                >
                  {difficulty}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-text-primary group-hover:text-emerald-400 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary line-clamp-2">
                  {description}
                </p>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-2 text-sm font-medium text-text-tertiary group-hover:text-emerald-400 transition-colors duration-300">
                <span>开始可视化</span>
                <div className="w-6 h-6 rounded-full bg-white/[0.05] flex items-center justify-center group-hover:bg-emerald-500/15 transition-colors duration-300">
                  <ArrowRight
                    weight="bold"
                    className="w-3 h-3 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
