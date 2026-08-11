import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SoftwareExplorer } from "@/components/software-explorer";

export const metadata: Metadata = { title: "软件图鉴", description: "按系统层次理解 AI Infra 与 HPC 的编译器、通信库、框架和工具。" };

export default function StackPage() {
  return <main id="main-content" className="page-shell"><PageHero index="03" eyebrow="SOFTWARE STACK TIMELINE" title="软件图鉴" description="沿着工程链路阅读软件生态：从环境、编译与并行模型，到 GPU、通信、框架、推理、调度与可观测性。图标帮助识别，层级帮助理解。" /><SoftwareExplorer /></main>;
}
