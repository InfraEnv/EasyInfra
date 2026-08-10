import { caseStudies, knowledgeNodes, learningTopics, softwareTools } from "@/content";

export interface SearchEntry {
  id: string;
  type: "学习" | "知识" | "软件" | "案例";
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export const searchIndex: SearchEntry[] = [
  ...learningTopics.map((topic) => ({ id: `learn-${topic.id}`, type: "学习" as const, title: topic.title, description: topic.summary, href: `/learn/?topic=${topic.id}`, keywords: `${topic.englishTitle} ${topic.directions.join(" ")}` })),
  ...knowledgeNodes.map((node) => ({ id: `node-${node.id}`, type: "知识" as const, title: node.label, description: node.summary, href: `/map/?node=${node.id}`, keywords: `${node.englishLabel} ${node.layer}` })),
  ...softwareTools.map((tool) => ({ id: `tool-${tool.slug}`, type: "软件" as const, title: tool.name, description: tool.summary, href: `/stack/?tool=${tool.slug}`, keywords: `${tool.category} ${tool.ecosystems.join(" ")}` })),
  ...caseStudies.map((item) => ({ id: `case-${item.slug}`, type: "案例" as const, title: item.title, description: item.summary, href: `/cases/${item.slug}/`, keywords: `${item.englishTitle} ${item.category}` })),
];

