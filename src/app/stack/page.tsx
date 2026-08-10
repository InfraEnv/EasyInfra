import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SoftwareExplorer } from "@/components/software-explorer";

export const metadata: Metadata = { title: "软件图鉴", description: "按系统层次理解 AI Infra 与 HPC 的编译器、通信库、框架和工具。" };

export default function StackPage() {
  return <main id="main-content" className="page-shell"><PageHero index="03" eyebrow="SOFTWARE ATLAS" title="软件图鉴" description="不是按字母排列的 Logo 墙。每张卡片都说明它位于技术栈的哪一层、解决什么问题、适合什么时候学习。" /><SoftwareExplorer /></main>;
}

