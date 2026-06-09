"use client";

import { Code } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emerald-500/15 flex items-center justify-center">
            <Code weight="bold" className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <span className="text-sm font-medium text-text-secondary">
            AlgoViz
          </span>
        </div>
        <p className="text-xs text-text-tertiary">
          LeetCode Algorithm Visualizer
        </p>
      </div>
    </footer>
  );
}
