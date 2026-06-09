"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  ListNumbers,
  Clock,
  Target,
} from "@phosphor-icons/react";

export interface ApproachData {
  intuition: string;
  steps: string[];
  complexity: {
    time: string;
    space: string;
    note?: string;
  };
  keyPoints?: string[];
}

interface ApproachSectionProps {
  data: ApproachData;
}

export default function ApproachSection({ data }: ApproachSectionProps) {
  return (
    <motion.section
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 100, damping: 22 }}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="h-px flex-1 bg-white/[0.06]" />
        <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-text-tertiary">
          算法思路
        </h2>
        <div className="h-px flex-1 bg-white/[0.06]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Intuition */}
        <div className="lg:col-span-3 p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <Lightbulb
                  weight="bold"
                  className="w-4 h-4 text-emerald-400"
                />
              </div>
              <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary">
                核心思想
              </h3>
            </div>
            <p className="text-sm md:text-[15px] leading-relaxed text-text-primary whitespace-pre-line">
              {data.intuition}
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="lg:col-span-2 p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8 h-full">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center">
                <ListNumbers
                  weight="bold"
                  className="w-4 h-4 text-amber-400"
                />
              </div>
              <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary">
                解题步骤
              </h3>
            </div>
            <ol className="flex flex-col gap-3">
              {data.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                >
                  <span className="shrink-0 w-6 h-6 rounded-md bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[11px] font-mono font-semibold text-amber-400">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Complexity */}
        <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8 h-full flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 flex items-center justify-center">
                <Clock weight="bold" className="w-4 h-4 text-sky-400" />
              </div>
              <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary">
                复杂度
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary mb-1.5">
                  时间复杂度
                </div>
                <div className="text-base font-mono font-semibold text-emerald-400">
                  {data.complexity.time}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary mb-1.5">
                  空间复杂度
                </div>
                <div className="text-base font-mono font-semibold text-emerald-400">
                  {data.complexity.space}
                </div>
              </div>
              {data.complexity.note && (
                <p className="text-[11px] leading-relaxed text-text-tertiary border-t border-white/[0.06] pt-3">
                  {data.complexity.note}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Key points */}
        {data.keyPoints && data.keyPoints.length > 0 && (
          <div className="lg:col-span-3 p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-rose-500/15 flex items-center justify-center">
                  <Target weight="bold" className="w-4 h-4 text-rose-400" />
                </div>
                <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary">
                  关键要点
                </h3>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {data.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                  >
                    <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-rose-400/70" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
