import type { Metadata } from "next";
import { LearningExplorer } from "@/components/learning-explorer";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "学习路径", description: "按阶段或目标选择 AI Infra、HPC 与并行计算学习路径。" };

export default function LearnPage() {
  return <main id="main-content" className="page-shell"><PageHero index="01" eyebrow="LEARNING PATHS" title="学习路径" description="不用先学完一整套计算机专业课程。选择你当前的位置或想解决的问题，然后沿着明确的前置关系向前。" /><LearningExplorer /></main>;
}

