import type { Metadata } from "next";
import { KnowledgeMap } from "@/components/knowledge-map";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "知识地图", description: "交互式浏览 AI Infra、HPC 与并行计算的知识依赖关系。" };

export default function MapPage() {
  return <main id="main-content" className="page-shell page-shell-wide"><PageHero index="02" eyebrow="KNOWLEDGE MAP" title="知识地图" description="这不是一张用来截图收藏的脑图。选择一个节点，查看它依赖什么、通向哪里、由哪些工具实现，以及如何亲手验证。" /><KnowledgeMap /></main>;
}

