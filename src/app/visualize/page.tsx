"use client";

import { motion } from "framer-motion";
import {
  Hash,
  FlowArrow,
  TreeStructure,
  Stack,
  Graph,
  Swap,
  ArrowsInLineHorizontal,
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AlgorithmCard from "@/components/ui/AlgorithmCard";

const categories = [
  {
    name: "数组与哈希",
    problems: [
      {
        title: "两数之和",
        description: "使用哈希表在 O(n) 时间内找到数组中两个数之和等于目标值的索引。",
        difficulty: "Easy" as const,
        icon: Hash,
        href: "/visualize/two-sum",
      },
      {
        title: "最长无重复子串",
        description: "滑动窗口技巧，找到字符串中最长的不含重复字符的连续子串。",
        difficulty: "Medium" as const,
        icon: Hash,
        href: "/visualize/longest-substring",
      },
    ],
  },
  {
    name: "链表",
    problems: [
      {
        title: "反转链表",
        description: "迭代地反转单链表，通过调整指针方向实现原地反转。",
        difficulty: "Easy" as const,
        icon: FlowArrow,
        href: "/visualize/reverse-linked-list",
      },
    ],
  },
  {
    name: "树与图",
    problems: [
      {
        title: "二叉树层序遍历",
        description: "使用 BFS 广度优先搜索逐层遍历二叉树节点。",
        difficulty: "Medium" as const,
        icon: TreeStructure,
        href: "/visualize/binary-tree-level-order",
      },
      {
        title: "二叉搜索树验证",
        description: "验证一棵二叉树是否为有效的二叉搜索树（BST）。",
        difficulty: "Medium" as const,
        icon: TreeStructure,
        href: "/visualize/validate-bst",
      },
      {
        title: "图的最短路径",
        description: "Dijkstra 算法可视化，找到加权图中从起点到终点的最短路径。",
        difficulty: "Medium" as const,
        icon: Graph,
        href: "/visualize/dijkstra",
      },
    ],
  },
  {
    name: "栈与队列",
    problems: [
      {
        title: "最小栈",
        description: "设计一个支持 push、pop、top 操作，并能在常数时间内检索最小元素的栈。",
        difficulty: "Medium" as const,
        icon: Stack,
        href: "/visualize/min-stack",
      },
    ],
  },
  {
    name: "排序",
    problems: [
      {
        title: "快速排序",
        description: "分治策略的经典排序算法，通过选择基准元素将数组分区排序。",
        difficulty: "Medium" as const,
        icon: Swap,
        href: "/visualize/quick-sort",
      },
      {
        title: "合并两个有序数组",
        description: "将两个有序数组合并为一个有序数组，使用双指针从后往前填充。",
        difficulty: "Easy" as const,
        icon: Swap,
        href: "/visualize/merge-sorted-array",
      },
    ],
  },
  {
    name: "二分查找",
    problems: [
      {
        title: "寻找两个正序数组的中位数",
        description: "在较短数组上进行二分分区，O(log(min(m,n))) 时间内求出两个正序数组合并后的中位数。",
        difficulty: "Hard" as const,
        icon: ArrowsInLineHorizontal,
        href: "/visualize/median-of-two-sorted-arrays",
      },
    ],
  },
];

export default function VisualizePage() {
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
            className="mb-16"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-text-tertiary">
              可视化中心
            </span>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tighter text-text-primary">
              按分类浏览
            </h1>
            <p className="mt-4 text-base text-text-secondary max-w-lg leading-relaxed">
              按算法类型分类浏览，选择感兴趣的领域开始学习。
            </p>
          </motion.div>

          {/* Categories */}
          <div className="flex flex-col gap-20">
            {categories.map((category, catIndex) => (
              <motion.section
                key={category.name}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-white/[0.06]" />
                  <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-text-tertiary">
                    {category.name}
                  </h2>
                  <div className="h-px flex-1 bg-white/[0.06]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {category.problems.map((problem, i) => (
                    <AlgorithmCard
                      key={problem.href}
                      {...problem}
                      index={catIndex * 10 + i}
                    />
                  ))}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
