import { caseStudies, knowledgeNodes, learningTopics, softwareTools } from "@/content";
import { courseRoute, courses, lessonRoute, lessons } from "@/content/courseware";

export interface SearchEntry {
  id: string;
  type: "学习" | "课程" | "知识" | "软件" | "案例";
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export const searchIndex: SearchEntry[] = [
  ...learningTopics.map((topic) => ({ id: topic.id, type: "学习" as const, title: topic.title, description: topic.summary, href: `/learn/?topic=${topic.slug}`, keywords: `${topic.englishTitle} ${topic.directions.join(" ")}` })),
  ...courses.map((course) => ({ id: course.id, type: "课程" as const, title: course.title, description: course.summary, href: courseRoute(course), keywords: `${course.englishTitle} ${course.slug}` })),
  ...lessons.map((lesson) => ({ id: lesson.id, type: "课程" as const, title: lesson.title, description: lesson.summary, href: lessonRoute(lesson), keywords: `${lesson.englishTitle} ${lesson.slug} ${lesson.teachesConceptIds.join(" ")}` })),
  ...knowledgeNodes.map((node) => ({ id: node.id, type: "知识" as const, title: node.label, description: node.summary, href: `/map/?node=${node.slug}`, keywords: `${node.englishLabel} ${node.layer}` })),
  ...softwareTools.map((tool) => ({ id: tool.id, type: "软件" as const, title: tool.name, description: tool.summary, href: `/stack/?tool=${tool.slug}`, keywords: `${tool.category} ${tool.ecosystems.join(" ")}` })),
  ...caseStudies.map((item) => ({ id: item.id, type: "案例" as const, title: item.title, description: item.summary, href: `/cases/${item.slug}/`, keywords: `${item.englishTitle} ${item.category}` })),
];
