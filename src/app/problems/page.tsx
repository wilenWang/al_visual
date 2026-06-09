"use client";

import { motion } from "framer-motion";
import {
  Hash,
  FlowArrow,
  TreeStructure,
  Stack,
  Graph,
  Swap,
  MagnifyingGlass,
  Faders,
  ArrowsInLineHorizontal,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AlgorithmCard from "@/components/ui/AlgorithmCard";

const allProblems = [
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
    title: "合并两个有序数组",
    description: "将两个有序数组合并为一个有序数组，使用双指针从后往前填充。",
    difficulty: "Easy" as const,
    icon: Swap,
    href: "/visualize/merge-sorted-array",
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
  {
    title: "最长无重复子串",
    description: "滑动窗口技巧，找到字符串中最长的不含重复字符的连续子串。",
    difficulty: "Medium" as const,
    icon: Hash,
    href: "/visualize/longest-substring",
  },
  {
    title: "二叉搜索树验证",
    description: "验证一棵二叉树是否为有效的二叉搜索树（BST）。",
    difficulty: "Medium" as const,
    icon: TreeStructure,
    href: "/visualize/validate-bst",
  },
  {
    title: "寻找两个正序数组的中位数",
    description: "在较短数组上进行二分分区，O(log(min(m,n))) 时间内求出两个正序数组合并后的中位数。",
    difficulty: "Hard" as const,
    icon: ArrowsInLineHorizontal,
    href: "/visualize/median-of-two-sorted-arrays",
  },
];

export default function ProblemsPage() {
  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Page header */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mb-12"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-text-tertiary">
              题目列表
            </span>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tighter text-text-primary">
              全部题目
            </h1>
            <p className="mt-4 text-base text-text-secondary max-w-lg leading-relaxed">
              选择一道题目开始可视化学习，每道题目都配有逐步动画演示。
            </p>
          </motion.div>

          {/* Search & Filter bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
            className="mb-10 flex flex-col sm:flex-row gap-3"
          >
            <div className="flex-1 relative">
              <MagnifyingGlass
                weight="bold"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary"
              />
              <input
                type="text"
                placeholder="搜索题目..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface border border-white/[0.06] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-emerald-500/30 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-300"
              />
            </div>
            <button className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-surface border border-white/[0.06] text-sm text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-all duration-300">
              <Faders weight="bold" className="w-4 h-4" />
              <span>筛选</span>
            </button>
          </motion.div>

          {/* Problem grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {allProblems.map((problem, i) => (
              <AlgorithmCard key={problem.href} {...problem} index={i} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
