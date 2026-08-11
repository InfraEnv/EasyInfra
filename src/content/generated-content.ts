import overlays from "./presentation-overlays.json";
import type { CaseMetadata, KnowledgeNode, LearningTopic, SoftwareTool } from "./types";
import { curriculumCatalog } from "./courseware";

type TopicSnapshot = LearningTopic & { id: string; slug: string };
type ConceptSnapshot = Omit<KnowledgeNode, "position"> & { id: string; slug: string };
type ToolSnapshot = Omit<SoftwareTool, "iconSlug" | "brandColor"> & { id: string };
type CaseSnapshot = CaseMetadata & { id: string };

const knowledgeOverlays = overlays.knowledge as Record<string, { position: { x: number; y: number } }>;
const softwareOverlays = overlays.software as Record<string, { iconSlug?: string; brandColor?: string }>;
const topicSnapshots = curriculumCatalog.topics as unknown as TopicSnapshot[];
const conceptSnapshots = curriculumCatalog.concepts as unknown as ConceptSnapshot[];
const toolSnapshots = curriculumCatalog.tools as unknown as ToolSnapshot[];
const caseSnapshots = curriculumCatalog.cases as unknown as CaseSnapshot[];
const positionFor = (slug: string) => {
  const overlay = knowledgeOverlays[slug];
  if (!overlay) throw new Error(`Missing EasyInfra knowledge position overlay: ${slug}`);
  return overlay.position;
};
const softwareOverlayFor = (slug: string) => {
  const overlay = softwareOverlays[slug];
  if (!overlay) throw new Error(`Missing EasyInfra software presentation overlay: ${slug}`);
  return overlay;
};

// Canonical namespaced IDs remain the only relationship keys. Slugs are used
// only at URL boundaries, while positions and brand presentation stay local.
export const learningTopics: LearningTopic[] = topicSnapshots;

export const knowledgeNodes: KnowledgeNode[] = conceptSnapshots.map((item) => ({
  ...item,
  position: positionFor(item.slug),
}));

export const softwareTools: SoftwareTool[] = toolSnapshots.map((item) => ({
  ...item,
  ...softwareOverlayFor(item.slug),
}));

export const caseStudies: CaseMetadata[] = caseSnapshots;

export const caseStudyMap = new Map(caseStudies.map((item) => [item.slug, item]));
