"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Graph,
  Stack,
  TreeStructure,
  Hash,
  FlowArrow,
  Swap,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroBackground from "@/components/ui/HeroBackground";
import AlgorithmCard from "@/components/ui/AlgorithmCard";

const featuredAlgorithms = [
  {
    title: "两数之和",
    description: "使用哈希表在 O(n) 时间内找到数组中两个数之和等于目标值的索引。",
    difficulty: "Easy" as const,
    icon: Hash,
    href: "/visualize/two-sum",
  },
  {
    title: "反转链表",
    description: "迭代地反转单链表，通过调整指针方向实现原地反转。",
    difficulty: "Easy" as const,
    icon: FlowArrow,
    href: "/visualize/reverse-linked-list",
  },
  {
    title: "二叉树层序遍历",
    description: "使用 BFS 广度优先搜索逐层遍历二叉树节点。",
    difficulty: "Medium" as const,
    icon: TreeStructure,
    href: "/visualize/binary-tree-level-order",
  },
  {
    title: "最小栈",
    description: "设计一个支持 push、pop、top 操作，并能在常数时间内检索最小元素的栈。",
    difficulty: "Medium" as const,
    icon: Stack,
    href: "/visualize/min-stack",
  },
  {
    title: "图的最短路径",
    description: "Dijkstra 算法可视化，找到加权图中从起点到终点的最短路径。",
    difficulty: "Medium" as const,
    icon: Graph,
    href: "/visualize/dijkstra",
  },
  {
    title: "快速排序",
    description: "分治策略的经典排序算法，通过选择基准元素将数组分区排序。",
    difficulty: "Medium" as const,
    icon: Swap,
    href: "/visualize/quick-sort",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <HeroBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[100dvh] px-6">
        <div className="max-w-[1400px] w-full mx-auto flex flex-col items-center text-center">
          {/* Eyebrow tag */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-400 bg-emerald-500/10 border border-emerald-500/15">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              交互式算法可视化
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ y: 30, opacity: 0, filter: "blur(8px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.5 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] text-text-primary max-w-4xl"
          >
            让算法
            <br />
            <span className="text-emerald-400">看得见</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.7 }}
            className="mt-8 text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl"
          >
            通过逐步动画和交互式可视化，深入理解 LeetCode 经典算法题的解题思路与执行过程。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.9 }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="/problems"
              className="group flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-black transition-all duration-500 hover:bg-emerald-400 active:scale-[0.98]"
            >
              <span>浏览题目</span>
              <div className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center">
                <ArrowRight
                  weight="bold"
                  className="w-3.5 h-3.5 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform duration-300"
                />
              </div>
            </a>
            <a
              href="/visualize"
              className="flex items-center gap-2 rounded-full border border-white/[0.1] px-7 py-3.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/[0.04] hover:border-white/[0.15] transition-all duration-500 active:scale-[0.98]"
            >
              开始可视化
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-1.5 rounded-full bg-white/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Algorithms Section */}
      <section className="relative z-10 py-24 md:py-40 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mb-16 md:mb-20"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-text-tertiary">
              精选题目
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tighter text-text-primary">
              热门可视化
            </h2>
            <p className="mt-4 text-base text-text-secondary max-w-md leading-relaxed">
              从经典 LeetCode 题目开始，逐步探索数据结构之美。
            </p>
          </motion.div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredAlgorithms.map((algo, i) => (
              <AlgorithmCard key={algo.href} {...algo} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
