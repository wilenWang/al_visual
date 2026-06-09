---
name: visualize-algorithm-problem
description: Use when adding a new algorithm problem visualization page to this Next.js project (al_visual) — covers the page skeleton, step-generator pattern, ApproachSection wiring, and how to register the new entry on /visualize and /problems.
---

# 在 al_visual 项目中实现一个算法题可视化

## 目标

在 `src/app/visualize/<slug>/page.tsx` 下新增一个题目页面,做到:

1. 页面三段结构一致:**题目描述 → 算法思路 → 可视化 + 控制台**
2. 算法以「步骤数组」驱动动画,支持**上一步/播放/下一步/重置**
3. 在 `/visualize`(分类页)和 `/problems`(全部题目)两处入口可达
4. 视觉风格沿用现有 token(`bg-surface` / `text-text-primary` / `emerald-500/15` …),不要引入新色板

## 何时使用

- 用户要求「把 X 算法做成可视化」「在这个项目里加一题」
- 已有题目要补充 ApproachSection / 调整模块顺序

## 何时不要使用

- 题目本身的算法逻辑没想清楚 — 先搞清算法,再用此 skill 落地
- 需要改全站布局/导航/主题 — 那不是题目页范畴

## 项目约定速查

| 关注点 | 约定 |
|--------|------|
| Next.js 版本 | **16.2.6**,App Router。看 `node_modules/next/dist/docs/` 验证当代 API,不要凭训练记忆 |
| React | 19,**`"use client"`** 必须写在文件第一行(题目页都是客户端组件) |
| 路由 | `src/app/visualize/<kebab-slug>/page.tsx` |
| 动画 | `framer-motion`(`motion`、`AnimatePresence`、`layout`),禁止再引入新动画库 |
| 图标 | `@phosphor-icons/react`,`weight="bold"` 为默认 |
| 样式 | Tailwind v4,只用现有 token:`bg-surface`、`bg-surface-elevated`、`text-text-primary/secondary/tertiary`、`white/[0.06]`/`white/[0.08]` 边框,强调色 `emerald-500` / `amber-500` / `sky-500` / `rose-500` 的 `/10–/30` 透明度档 |
| 难度 | 仅支持 `"Easy" | "Medium" | "Hard"`(见 `AlgorithmCard.tsx:13`) |
| 复用组件 | `Navbar`、`Footer`、`ApproachSection`、`AlgorithmCard` |

## 标准页面骨架

新文件 `src/app/visualize/<slug>/page.tsx`:

```tsx
"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, ArrowCounterClockwise, SkipForward, SkipBack,
  /* 题目主题图标,如 Hash / ArrowsInLineHorizontal */
} from "@phosphor-icons/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ApproachSection, { type ApproachData } from "@/components/ui/ApproachSection";

// 1) 算法思路(题目描述与可视化之间渲染)
const approach: ApproachData = {
  intuition: "为什么这样想 + 关键洞察",
  steps: ["1...", "2...", "3..."],
  complexity: { time: "O(?)", space: "O(?)", note: "可选补充" },
  keyPoints: ["边界处理", "为什么不选另一种解法", "..."],
};

// 2) 单步快照(只包含渲染需要的字段,纯数据)
interface Step {
  /* 指针、辅助结构、当前比较值、是否完成、描述等 */
  description: string;
  done: boolean;
}

// 3) 一次性把整轮算法展开成 Step[],UI 只负责按 index 切换
function generateSteps(/* 题目输入 */): Step[] {
  const steps: Step[] = [];
  // 在每个有意义的「时刻」push 一个 Step:
  //   - 进入新一轮
  //   - 做出比较/分支决策
  //   - 修改了关键数据结构
  //   - 找到答案
  return steps;
}

const defaultInput = /* 适合演示的小规模输入 */;

export default function Page() {
  const [steps] = useState(() => generateSteps(/* defaultInput */));
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const step = steps[currentStep];

  const goNext = useCallback(
    () => setCurrentStep((p) => Math.min(p + 1, steps.length - 1)),
    [steps.length]
  );
  const goPrev = useCallback(() => setCurrentStep((p) => Math.max(p - 1, 0)), []);
  const reset = useCallback(() => { setCurrentStep(0); setIsPlaying(false); }, []);
  const togglePlay = useCallback(() => setIsPlaying((p) => !p), []);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => {
      setCurrentStep((p) => {
        if (p >= steps.length - 1) { setIsPlaying(false); return p; }
        return p + 1;
      });
    }, 1500); // 复杂题目用 2000
    return () => clearInterval(t);
  }, [isPlaying, steps.length]);

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* === 题目 header === */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="mb-10"
          >
            {/* tag + 图标 + 中文标题 + 题面描述 */}
          </motion.div>

          {/* === 算法思路(顺序:header → ApproachSection → 可视化) === */}
          <ApproachSection data={approach} />

          {/* === 可视化 + 控制台:左 2/3 数据展示,右 1/3 步骤+控制+代码 === */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">{/* 数据卡片 */}</div>
            <div className="space-y-6">
              {/* 当前步骤卡片(描述 + 进度条) */}
              {/* 控制面板(SkipBack / Play / SkipForward / Reset) */}
              {/* 代码片段卡片 */}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
```

参考已实现的两份样板:
- 哈希表(简单):`src/app/visualize/two-sum/page.tsx`
- 二分分区(复杂):`src/app/visualize/median-of-two-sorted-arrays/page.tsx`(用了 `lg:grid-cols-5`,3:2 划分)

## 卡片样式(必须照抄,保持一致)

```tsx
<div className="p-1.5 rounded-[1.5rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
  <div className="rounded-[calc(1.5rem-0.375rem)] bg-surface p-6 md:p-8">
    <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-text-tertiary mb-6">
      标题
    </h3>
    {/* 内容 */}
  </div>
</div>
```

元素状态色(从已有页面提取,新题目应当复用而非新造):

| 状态 | 类名 |
|------|------|
| 默认 | `bg-surface-elevated border-white/[0.08] text-text-primary` |
| 当前游标 | `bg-amber-500/15 border-amber-500/30 text-amber-400` |
| 命中/匹配 | `bg-emerald-500/15 border-emerald-500/30 text-emerald-400` |
| 最终答案 | `bg-emerald-500/20 border-emerald-500/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.15)]` |
| 错误/排除 | `bg-rose-500/15 border-rose-500/30 text-rose-400` |

## 控制台四按钮(原样复用)

`SkipBack` → `Play/Pause`(emerald 大按钮,12×12)→ `SkipForward` → `ArrowCounterClockwise`,各按钮配 `disabled` + `active:scale-[0.95]`。具体类名见 `two-sum/page.tsx:308-352`。

## generateSteps 设计要点

- **纯函数,无副作用**:输入算法参数,输出 `Step[]`。组件里只 `useState(() => generateSteps(...))` 一次。
- **每个 Step 是「这一刻屏幕该长什么样」的快照**:对涉及的可变结构(Map / Set / 数组切片)要拷贝一份,避免动画看到的是同一引用被后续 mutate。
- **粒度**:在「人想暂停看一眼」的位置 push 一个 Step。一般包括:进入新一轮、关键比较、分支决策、写入关键数据、收敛/命中。
- **description**:中文一句话,引用具体下标和值(`"检查 nums[2] = 11,需要 complement = -4"`),让用户看动画时能直接读懂为什么。
- **done**:最后一步置 `true`,UI 可据此切换"找到答案"高亮。

## ApproachData 写作要点

- `intuition`:为什么暴力解不行,以及关键观察是什么。允许多句、`\n` 换行。
- `steps`:5–7 条,**祈使句**,每条对应算法的一个阶段;不写代码,写决策。
- `complexity.note`:解释"为什么是这个复杂度"(例如"只在较短数组上二分")。
- `keyPoints`:容易写错的边界、奇偶处理、为什么这样选下标。

## 入口注册(两处都要改,否则页面是"孤岛")

### 1. `src/app/visualize/page.tsx`

在合适的 `categories[*].problems` 数组里加一条;若没有合适分类,新加一个分类对象。`difficulty` 必须是 `"Easy" | "Medium" | "Hard"` 字面量并加 `as const`。

### 2. `src/app/problems/page.tsx`

在 `allProblems` 数组追加同样字段的一条。

两处的 `icon` 引用从 `@phosphor-icons/react` 取(必要时在文件顶部新增 import)。

## 验证(每次都要做)

不要"看起来对了"就提交。完整流程:

```bash
# 启动 dev(若已在 3000 端口跑,跳过)
npm run dev

# 三个端点 200 + 关键文案存在
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/visualize/<slug>
curl -s http://localhost:3000/visualize/<slug> | grep -oE '<题目中文名>|算法思路|核心思想|当前步骤'

# 两个列表也能看到入口
curl -s http://localhost:3000/visualize | grep -oE '<题目中文名>'
curl -s http://localhost:3000/problems  | grep -oE '<题目中文名>'
```

如果你能在浏览器里手动验:点 Play,看每一步描述是否对应屏幕变化;点上/下一步、重置,边界(第一步、最后一步)按钮 disabled 是否正确。

## 常见错误

| 现象 | 原因 / 修复 |
|------|-------------|
| 动画里 Map/数组每步内容都一样 | `generateSteps` 里没拷贝就 push,改成 `new Map(map)` / `arr.slice()` |
| 难度颜色不对 / 类型报错 | difficulty 没用 `as const`,或写了 `"Hard "` 之类 |
| `useState/useEffect` 报错 | 文件首行漏了 `"use client"` |
| 列表页看不到新题 | 只改了 `/visualize` 没改 `/problems`(或反之) |
| 控制台多次点 Play 跳步 | `useEffect` 里没 `clearInterval`,或依赖数组漏了 |
| 算法思路出现在底部 | 应放在 header 之后、可视化网格之前;可视化网格自己加 `mt-12` |

## 红旗 — 看到立刻停下重做

- 在 `<main>` 之外渲染卡片(打破布局)
- 把 `generateSteps` 写进 `useEffect`(每次渲染重算)
- 用 `index` 作为 motion 的 `key`(动画错乱),改用稳定 id
- 引入新的色板/字号 token(必须用现有 design system)
- 写了「这是 fallback 兼容旧版本」「这是为了未来扩展」的代码 — 删掉

## 完成清单

- [ ] `src/app/visualize/<slug>/page.tsx` 创建,含 `"use client"`、`generateSteps`、`ApproachSection`
- [ ] `ApproachData` 四个字段都写了真实内容
- [ ] header → ApproachSection → 可视化网格 顺序正确
- [ ] `/visualize/page.tsx` 加入口
- [ ] `/problems/page.tsx` 加入口
- [ ] `npm run dev` + 三处 `curl` 全部 200 且关键词命中
- [ ] 浏览器手动跑一遍 Play / Prev / Next / Reset
