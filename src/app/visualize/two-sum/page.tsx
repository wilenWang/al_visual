"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ArrowCounterClockwise,
  SkipForward,
  SkipBack,
  Hash,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ApproachSection, {
  type ApproachData,
} from "@/components/ui/ApproachSection";

const approach: ApproachData = {
  intuition:
    "暴力解法需要枚举所有两数组合，时间为 O(n²)。我们用一张哈希表把已经访问过的数字及其下标记录下来，每遍历到一个新数字 nums[i]，就去查找 target - nums[i] 是否已经在哈希表中——如果在，就找到了答案；如果不在，再把当前数字存进去。这样每个元素只需访问一次。",
  steps: [
    "建立空哈希表 map，键为数值，值为索引。",
    "从左到右遍历数组：对每个 nums[i]，计算 complement = target - nums[i]。",
    "若 map 中已有 complement，则说明之前的某个下标 j 与当前 i 配对成功，返回 [j, i]。",
    "否则将 (nums[i] -> i) 写入 map，继续下一轮。",
    "遍历结束仍未匹配，说明无解（题目通常保证有解）。",
  ],
  complexity: {
    time: "O(n)",
    space: "O(n)",
    note: "用哈希表把查找 complement 的代价从 O(n) 降到平均 O(1)，整体一次遍历完成。",
  },
  keyPoints: [
    "把“查找配对”问题转化为“查找补数”，是哈希表的经典套路。",
    "查询发生在写入之前，避免同一个元素与自己配对（除非 target = 2 * nums[i] 且出现两次）。",
    "返回的下标顺序是 [较早出现, 当前位置]，即 [map.get(complement), i]。",
    "数组无序、元素允许重复，但题目限定恰好一组解。",
  ],
};

interface Step {
  nums: number[];
  target: number;
  i: number;
  j: number;
  hashMap: Map<number, number>;
  found: boolean;
  description: string;
}

function generateSteps(nums: number[], target: number): Step[] {
  const steps: Step[] = [];
  const hashMap = new Map<number, number>();

  steps.push({
    nums,
    target,
    i: -1,
    j: -1,
    hashMap: new Map(),
    found: false,
    description: "初始化哈希表，开始遍历数组...",
  });

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    steps.push({
      nums,
      target,
      i,
      j: -1,
      hashMap: new Map(hashMap),
      found: false,
      description: `检查 nums[${i}] = ${nums[i]}，需要找 complement = ${target} - ${nums[i]} = ${complement}`,
    });

    if (hashMap.has(complement)) {
      const j = hashMap.get(complement)!;
      steps.push({
        nums,
        target,
        i,
        j,
        hashMap: new Map(hashMap),
        found: true,
        description: `找到 complement ${complement} 在索引 ${j}！答案为 [${j}, ${i}]`,
      });
      return steps;
    }

    steps.push({
      nums,
      target,
      i,
      j: -1,
      hashMap: new Map(hashMap),
      found: false,
      description: `未找到 ${complement}，将 ${nums[i]} -> ${i} 存入哈希表`,
    });

    hashMap.set(nums[i], i);
  }

  steps.push({
    nums,
    target,
    i: -1,
    j: -1,
    hashMap: new Map(hashMap),
    found: false,
    description: "遍历结束，未找到符合条件的两个数。",
  });

  return steps;
}

const defaultNums = [2, 7, 11, 15];
const defaultTarget = 9;

export default function TwoSumPage() {
  const [steps] = useState(() => generateSteps(defaultNums, defaultTarget));
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = steps[currentStep];

  const goNext = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);

  const goPrev = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Auto-play
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Page header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <Hash weight="bold" className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-text-tertiary">
                哈希表
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-text-primary">
              两数之和
            </h1>
            <p className="mt-3 text-sm text-text-secondary max-w-xl leading-relaxed">
              给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。
            </p>
          </motion.div>

          <ApproachSection data={approach} />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Visualization panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Array visualization */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-6">
                    数组 nums
                  </h3>
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    {step.nums.map((num, idx) => {
                      let state: "default" | "current" | "complement" | "found" =
                        "default";
                      if (step.found && (idx === step.i || idx === step.j)) {
                        state = "found";
                      } else if (idx === step.i) {
                        state = "current";
                      } else if (step.j >= 0 && idx === step.j) {
                        state = "complement";
                      }

                      const stateStyles = {
                        default:
                          "bg-surface-elevated border-white/[0.08] text-text-primary",
                        current:
                          "bg-amber-500/15 border-amber-500/30 text-amber-400",
                        complement:
                          "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
                        found:
                          "bg-emerald-500/20 border-emerald-500/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]",
                      };

                      return (
                        <motion.div
                          key={idx}
                          layout
                          animate={{
                            scale: state === "found" ? 1.08 : 1,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                          className="relative flex flex-col items-center gap-1.5"
                        >
                          <div
                            className={`w-14 h-14 md:w-16 md:h-16 rounded-xl border-2 flex items-center justify-center text-lg md:text-xl font-bold font-mono transition-all duration-500 ${stateStyles[state]}`}
                          >
                            {num}
                          </div>
                          <span className="text-[10px] font-mono text-text-tertiary">
                            [{idx}]
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Target */}
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <span className="text-xs text-text-tertiary uppercase tracking-wide">
                      target =
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-lg font-bold font-mono text-text-primary">
                      {step.target}
                    </div>
                  </div>
                </div>
              </div>

              {/* HashMap visualization */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-6">
                    哈希表
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <AnimatePresence mode="popLayout">
                      {Array.from(step.hashMap.entries()).map(
                        ([key, value]) => (
                          <motion.div
                            key={key}
                            layout
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 25,
                            }}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-white/[0.08]"
                          >
                            <span className="text-sm font-mono text-text-secondary">
                              {key}
                            </span>
                            <span className="text-xs text-text-tertiary">
                              -
                            </span>
                            <span className="text-sm font-mono font-semibold text-emerald-400">
                              {value}
                            </span>
                          </motion.div>
                        )
                      )}
                    </AnimatePresence>
                    {step.hashMap.size === 0 && (
                      <span className="text-sm text-text-tertiary italic">
                        空
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Control panel */}
            <div className="space-y-6">
              {/* Step description */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-4">
                    当前步骤
                  </h3>
                  <p className="text-sm leading-relaxed text-text-primary min-h-[3rem]">
                    {step.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-text-tertiary font-mono">
                      Step {currentStep + 1} / {steps.length}
                    </span>
                    <div className="flex-1 mx-4 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full bg-emerald-500/60 rounded-full"
                        animate={{
                          width: `${((currentStep + 1) / steps.length) * 100}%`,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-5">
                    控制面板
                  </h3>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={goPrev}
                      disabled={currentStep === 0}
                      className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/[0.08] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 active:scale-[0.95]"
                    >
                      <SkipBack weight="bold" className="w-4 h-4" />
                    </button>
                    <button
                      onClick={togglePlay}
                      className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-black hover:bg-emerald-400 transition-all duration-300 active:scale-[0.95]"
                    >
                      {isPlaying ? (
                        <div className="flex gap-1">
                          <div className="w-1 h-3 bg-black rounded-full" />
                          <div className="w-1 h-3 bg-black rounded-full" />
                        </div>
                      ) : (
                        <Play weight="fill" className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      onClick={goNext}
                      disabled={currentStep === steps.length - 1}
                      className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/[0.08] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 active:scale-[0.95]"
                    >
                      <SkipForward weight="bold" className="w-4 h-4" />
                    </button>
                    <button
                      onClick={reset}
                      className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/[0.08] transition-all duration-300 active:scale-[0.95]"
                    >
                      <ArrowCounterClockwise
                        weight="bold"
                        className="w-4 h-4"
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Code snippet */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 overflow-x-auto">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-4">
                    代码
                  </h3>
                  <pre className="text-xs font-mono leading-relaxed text-text-secondary">
                    <code>{`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
