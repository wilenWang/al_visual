"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ArrowCounterClockwise,
  SkipForward,
  SkipBack,
  ArrowsInLineHorizontal,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ApproachSection, {
  type ApproachData,
} from "@/components/ui/ApproachSection";

const approach: ApproachData = {
  intuition:
    "若先合并两个数组再取中位数需要 O(m+n)。题目要求 O(log(min(m,n)))，所以不去真的合并，而是在较短数组上做二分：把两个数组各切一刀，使得左半部分恰好凑足 (m+n+1)/2 个元素。当左半最大值 ≤ 右半最小值时，分割合法，中位数就由分割点四个邻居决定。",
  steps: [
    "保证 nums1 是较短的数组（不是就交换），令 m = nums1.length, n = nums2.length。",
    "在 nums1 上二分：low = 0, high = m。每轮取 i = (low + high) / 2，自动得到 j = (m + n + 1)/2 - i。",
    "记四个边界：maxLeftA = nums1[i-1], minRightA = nums1[i], maxLeftB = nums2[j-1], minRightB = nums2[j]（越界时用 ±∞ 占位）。",
    "若 maxLeftA ≤ minRightB 且 maxLeftB ≤ minRightA：分割合法，跳到第 5 步。",
    "若 maxLeftA > minRightB：i 太大，high = i - 1；否则 i 太小，low = i + 1，回到第 2 步。",
    "总长度为奇数：中位数 = max(maxLeftA, maxLeftB)；为偶数：中位数 = (max(maxLeftA, maxLeftB) + min(minRightA, minRightB)) / 2。",
  ],
  complexity: {
    time: "O(log(min(m, n)))",
    space: "O(1)",
    note: "只在较短数组上二分，循环次数等于其长度的对数；不申请额外结构，原地比较即可。",
  },
  keyPoints: [
    "总在较短数组二分，保证 j 始终落在 [0, n] 区间，避免越界。",
    "用 (m+n+1)/2 而非 (m+n)/2，可以让奇偶情况下左半元素数都能正确凑齐。",
    "i = 0 时左半 A 视为 -∞，i = m 时右半 A 视为 +∞，B 同理——这是边界处理的关键。",
    "判断不合法的方向：maxLeftA > minRightB 说明左半 A 多了，要把 i 减小。",
    "找到合法分割后无需排序左/右两半，最大/最小值已经由分割点直接给出。",
  ],
};

/* ─────────────────────────── Types ─────────────────────────── */

interface Partition {
  leftA: number[];
  rightA: number[];
  leftB: number[];
  rightB: number[];
  i: number; // partition index in nums1
  j: number; // partition index in nums2
  maxLeft: number;
  minRight: number;
  isValid: boolean;
  low: number;
  high: number;
}

interface Step {
  partition: Partition;
  description: string;
  median: number | null;
  done: boolean;
}

/* ───────────────────────── Algorithm ───────────────────────── */

function generateSteps(nums1: number[], nums2: number[]): Step[] {
  const steps: Step[] = [];

  // Ensure nums1 is the shorter array
  if (nums1.length > nums2.length) {
    [nums1, nums2] = [nums2, nums1];
  }

  const m = nums1.length;
  const n = nums2.length;
  const totalLeft = Math.floor((m + n + 1) / 2);

  steps.push({
    partition: {
      leftA: [],
      rightA: [...nums1],
      leftB: [],
      rightB: [...nums2],
      i: -1,
      j: -1,
      maxLeft: -Infinity,
      minRight: Infinity,
      isValid: false,
      low: 0,
      high: m,
    },
    description: `初始化：nums1 长度 ${m}，nums2 长度 ${n}。总长度 ${m + n}，左半部分需要 ${totalLeft} 个元素。在较短的 nums1 中进行二分查找。`,
    median: null,
    done: false,
  });

  let low = 0;
  let high = m;

  while (low <= high) {
    const i = Math.floor((low + high) / 2);
    const j = totalLeft - i;

    const maxLeftA = i === 0 ? -Infinity : nums1[i - 1];
    const minRightA = i === m ? Infinity : nums1[i];
    const maxLeftB = j === 0 ? -Infinity : nums2[j - 1];
    const minRightB = j === n ? Infinity : nums2[j];

    const partition: Partition = {
      leftA: nums1.slice(0, i),
      rightA: nums1.slice(i),
      leftB: nums2.slice(0, j),
      rightB: nums2.slice(j),
      i,
      j,
      maxLeft: Math.max(maxLeftA, maxLeftB),
      minRight: Math.min(minRightA, minRightB),
      isValid: false,
      low,
      high,
    };

    steps.push({
      partition,
      description: `二分查找：low=${low}, high=${high}。取 i=${i}（nums1 前 ${i} 个），则 j=${j}（nums2 前 ${j} 个）。leftA 最大值=${maxLeftA === -Infinity ? "-∞" : maxLeftA}，rightA 最小值=${minRightA === Infinity ? "+∞" : minRightA}；leftB 最大值=${maxLeftB === -Infinity ? "-∞" : maxLeftB}，rightB 最小值=${minRightB === Infinity ? "+∞" : minRightB}。`,
      median: null,
      done: false,
    });

    if (maxLeftA <= minRightB && maxLeftB <= minRightA) {
      // Valid partition found
      partition.isValid = true;
      const isEven = (m + n) % 2 === 0;
      const median = isEven
        ? (Math.max(maxLeftA, maxLeftB) + Math.min(minRightA, minRightB)) / 2
        : Math.max(maxLeftA, maxLeftB);

      steps.push({
        partition: { ...partition, isValid: true },
        description: `找到有效分区！maxLeftA(${maxLeftA === -Infinity ? "-∞" : maxLeftA}) ≤ minRightB(${minRightB === Infinity ? "+∞" : minRightB}) 且 maxLeftB(${maxLeftB === -Infinity ? "-∞" : maxLeftB}) ≤ minRightA(${minRightA === Infinity ? "+∞" : minRightA})。总长度 ${m + n} 为${isEven ? "偶数" : "奇数"}，中位数 = ${isEven ? `(maxLeft + minRight) / 2` : "maxLeft"} = ${median}。`,
        median,
        done: true,
      });
      return steps;
    } else if (maxLeftA > minRightB) {
      steps.push({
        partition: { ...partition },
        description: `maxLeftA(${maxLeftA}) > minRightB(${minRightB})，说明 i 取大了，需要向左移动：high = ${i - 1}。`,
        median: null,
        done: false,
      });
      high = i - 1;
    } else {
      steps.push({
        partition: { ...partition },
        description: `maxLeftB(${maxLeftB}) > minRightA(${minRightA})，说明 i 取小了，需要向右移动：low = ${i + 1}。`,
        median: null,
        done: false,
      });
      low = i + 1;
    }
  }

  steps.push({
    partition: {
      leftA: [],
      rightA: [...nums1],
      leftB: [],
      rightB: [...nums2],
      i: -1,
      j: -1,
      maxLeft: -Infinity,
      minRight: Infinity,
      isValid: false,
      low: 0,
      high: m,
    },
    description: "未找到有效分区（这种情况不应发生）。",
    median: null,
    done: true,
  });

  return steps;
}

/* ───────────────────────── Defaults ────────────────────────── */

const defaultNums1 = [1, 3, 8, 9, 15];
const defaultNums2 = [7, 11, 18, 19, 21, 25];

/* ────────────────────────── Page ───────────────────────────── */

export default function MedianOfTwoSortedArraysPage() {
  const [steps] = useState(() =>
    generateSteps(defaultNums1, defaultNums2)
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = steps[currentStep];
  const p = step.partition;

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
    }, 2000);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  /* ──────────────────────── Render helpers ──────────────────── */

  const renderArray = (
    arr: number[],
    label: string,
    highlightIdx: number | null = null,
    highlightColor: string = "emerald"
  ) => (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary">
        {label}
      </span>
      <div className="flex items-center gap-1.5 flex-wrap">
        {arr.length === 0 ? (
          <span className="text-xs text-text-tertiary italic">空</span>
        ) : (
          arr.map((num, idx) => {
            const isHighlight = highlightIdx !== null && idx === highlightIdx;
            const colorClass =
              highlightColor === "emerald"
                ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                : "bg-amber-500/15 border-amber-500/30 text-amber-400";
            return (
              <motion.div
                key={`${label}-${num}-${idx}`}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`w-10 h-10 md:w-11 md:h-11 rounded-lg border-2 flex items-center justify-center text-sm font-bold font-mono transition-all duration-500 ${
                  isHighlight
                    ? colorClass
                    : "bg-surface-elevated border-white/[0.08] text-text-primary"
                }`}
              >
                {num}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* ─────────────── Page header ─────────────── */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <ArrowsInLineHorizontal
                  weight="bold"
                  className="w-4 h-4 text-emerald-400"
                />
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-text-tertiary">
                二分查找
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-text-primary">
              寻找两个正序数组的中位数
            </h1>
            <p className="mt-3 text-sm text-text-secondary max-w-2xl leading-relaxed">
              给定两个大小分别为 m 和 n 的正序数组 nums1 和 nums2，找出这两个正序数组的中位数。要求算法的时间复杂度为 O(log(m+n))。
            </p>
          </motion.div>

          <ApproachSection data={approach} />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* ─────────── Visualization panel (left, 3 cols) ─────────── */}
            <div className="lg:col-span-3 space-y-5">
              {/* Two arrays */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8 space-y-6">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary">
                    输入数组
                  </h3>
                  {renderArray(defaultNums1, "nums1")}
                  {renderArray(defaultNums2, "nums2")}
                </div>
              </div>

              {/* Partition visualization */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary">
                      当前分区
                    </h3>
                    {p.isValid && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wide text-emerald-400 bg-emerald-500/10 border border-emerald-500/15">
                        有效分区
                      </span>
                    )}
                  </div>

                  {/* Partition bar */}
                  <div className="space-y-4">
                    {/* nums1 partition */}
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary">
                        nums1 分区 (i = {p.i})
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 flex items-center gap-1.5 flex-wrap p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          {p.leftA.length === 0 ? (
                            <span className="text-xs text-text-tertiary italic">
                              leftA (空)
                            </span>
                          ) : (
                            p.leftA.map((n, i) => (
                              <motion.div
                                key={`la-${n}-${i}`}
                                layout
                                className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xs font-bold font-mono text-emerald-400"
                              >
                                {n}
                              </motion.div>
                            ))
                          )}
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div className="flex-1 flex items-center gap-1.5 flex-wrap p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          {p.rightA.length === 0 ? (
                            <span className="text-xs text-text-tertiary italic">
                              rightA (空)
                            </span>
                          ) : (
                            p.rightA.map((n, i) => (
                              <motion.div
                                key={`ra-${n}-${i}`}
                                layout
                                className="w-9 h-9 rounded-lg bg-surface-elevated border border-white/[0.08] flex items-center justify-center text-xs font-bold font-mono text-text-primary"
                              >
                                {n}
                              </motion.div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>

                    {/* nums2 partition */}
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary">
                        nums2 分区 (j = {p.j})
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 flex items-center gap-1.5 flex-wrap p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          {p.leftB.length === 0 ? (
                            <span className="text-xs text-text-tertiary italic">
                              leftB (空)
                            </span>
                          ) : (
                            p.leftB.map((n, i) => (
                              <motion.div
                                key={`lb-${n}-${i}`}
                                layout
                                className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-bold font-mono text-amber-400"
                              >
                                {n}
                              </motion.div>
                            ))
                          )}
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div className="flex-1 flex items-center gap-1.5 flex-wrap p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          {p.rightB.length === 0 ? (
                            <span className="text-xs text-text-tertiary italic">
                              rightB (空)
                            </span>
                          ) : (
                            p.rightB.map((n, i) => (
                              <motion.div
                                key={`rb-${n}-${i}`}
                                layout
                                className="w-9 h-9 rounded-lg bg-surface-elevated border border-white/[0.08] flex items-center justify-center text-xs font-bold font-mono text-text-primary"
                              >
                                {n}
                              </motion.div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Boundary values */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary block mb-2">
                        maxLeft
                      </span>
                      <span
                        className={`text-2xl font-bold font-mono ${
                          p.isValid ? "text-emerald-400" : "text-text-primary"
                        }`}
                      >
                        {p.maxLeft === -Infinity ? "-∞" : p.maxLeft}
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary block mb-2">
                        minRight
                      </span>
                      <span
                        className={`text-2xl font-bold font-mono ${
                          p.isValid ? "text-emerald-400" : "text-text-primary"
                        }`}
                      >
                        {p.minRight === Infinity ? "+∞" : p.minRight}
                      </span>
                    </div>
                  </div>

                  {/* Median result */}
                  <AnimatePresence>
                    {step.median !== null && (
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 20,
                        }}
                        className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center"
                      >
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-400/70 block mb-1">
                          中位数
                        </span>
                        <span className="text-4xl font-bold font-mono text-emerald-400">
                          {step.median}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* ─────────── Control panel (right, 2 cols) ─────────── */}
            <div className="lg:col-span-2 space-y-5">
              {/* Step description */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-4">
                    当前步骤
                  </h3>
                  <p className="text-sm leading-relaxed text-text-primary min-h-[4rem]">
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

              {/* Binary search range indicator */}
              <div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6">
                  <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-4">
                    二分查找范围
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 flex items-center justify-center py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-sm font-mono text-text-secondary">
                        low ={" "}
                        <span className="text-text-primary font-semibold">
                          {p.low}
                        </span>
                      </span>
                    </div>
                    <div className="text-text-tertiary">→</div>
                    <div className="flex-1 flex items-center justify-center py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-sm font-mono text-text-secondary">
                        high ={" "}
                        <span className="text-text-primary font-semibold">
                          {p.high}
                        </span>
                      </span>
                    </div>
                  </div>
                  {/* Visual range bar */}
                  <div className="mt-4 relative h-2 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className="absolute top-0 bottom-0 rounded-full bg-emerald-500/40"
                      animate={{
                        left: `${(p.low / defaultNums1.length) * 100}%`,
                        width: `${
                          ((p.high - p.low + 1) / defaultNums1.length) * 100
                        }%`,
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                    {/* Current i marker */}
                    {p.i >= 0 && (
                      <motion.div
                        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                        animate={{
                          left: `${((p.i + 0.5) / defaultNums1.length) * 100}%`,
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      />
                    )}
                  </div>
                  <div className="mt-2 flex justify-between text-[10px] font-mono text-text-tertiary">
                    {defaultNums1.map((n, i) => (
                      <span key={i}>{n}</span>
                    ))}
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
                      )
                      }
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
                  <pre className="text-[11px] font-mono leading-relaxed text-text-secondary">
                    <code>{`function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) {
    [nums1, nums2] = [nums2, nums1];
  }
  const m = nums1.length, n = nums2.length;
  let low = 0, high = m;
  const halfLen = Math.floor((m + n + 1) / 2);

  while (low <= high) {
    const i = Math.floor((low + high) / 2);
    const j = halfLen - i;

    const maxLeftA = i === 0 ? -Infinity : nums1[i - 1];
    const minRightA = i === m ? Infinity : nums1[i];
    const maxLeftB = j === 0 ? -Infinity : nums2[j - 1];
    const minRightB = j === n ? Infinity : nums2[j];

    if (maxLeftA <= minRightB && maxLeftB <= minRightA) {
      if ((m + n) % 2 === 0) {
        return (Math.max(maxLeftA, maxLeftB)
              + Math.min(minRightA, minRightB)) / 2;
      }
      return Math.max(maxLeftA, maxLeftB);
    } else if (maxLeftA > minRightB) {
      high = i - 1;
    } else {
      low = i + 1;
    }
  }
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
