export type Stage = "foundations" | "systems-parallel" | "gpu-infra";

export type Direction =
  | "parallel"
  | "hpc"
  | "gpu"
  | "distributed-training"
  | "inference"
  | "network-cluster";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface ResourceLink {
  title: string;
  url: string;
  type: "primary" | "supplemental" | "official";
  language: "zh" | "en";
  note: string;
  lastVerified: string;
}

export interface LearningTopic {
  id: string;
  slug: string;
  title: string;
  englishTitle: string;
  stage: Stage;
  directions: Direction[];
  summary: string;
  outcome: string;
  duration: string;
  hardware: string;
  prerequisiteIds: string[];
  knowledgeIds: string[];
  caseIds: string[];
  resources: ResourceLink[];
}

export type KnowledgeLayer =
  | "foundation"
  | "systems"
  | "parallel"
  | "cluster"
  | "ai-infra";

export interface KnowledgeNode {
  id: string;
  slug: string;
  label: string;
  englishLabel: string;
  layer: KnowledgeLayer;
  summary: string;
  why: string;
  prerequisites: string[];
  next: string[];
  resourceIds: string[];
  toolIds: string[];
  caseIds: string[];
  position: { x: number; y: number };
}

export type SoftwareCategory =
  | "compiler-build"
  | "parallel"
  | "gpu"
  | "communication"
  | "framework"
  | "operator-inference"
  | "environment"
  | "observability"
  | "scheduler";

export type SoftwareStatus = "active" | "mature" | "legacy";

export type SoftwareEcosystem =
  | "cross-platform"
  | "nvidia"
  | "amd"
  | "intel"
  | "linux"
  | "cloud-native";

export interface SoftwareTool {
  id: string;
  slug: string;
  name: string;
  category: SoftwareCategory;
  summary: string;
  useCase: string;
  difficulty: Difficulty;
  status: SoftwareStatus;
  ecosystems: SoftwareEcosystem[];
  website: string;
  docs: string;
  github?: string;
  knowledgeIds: string[];
  caseIds: string[];
  iconSlug?: string;
  brandColor?: string;
}

export interface CaseMetadata {
  id: string;
  slug: string;
  bodyAsset: string;
  title: string;
  englishTitle: string;
  category: "systems" | "parallel" | "gpu" | "communication";
  difficulty: Difficulty;
  duration: string;
  environment: string;
  hardware: string;
  summary: string;
  outcomes: string[];
  prerequisiteIds: string[];
  toolIds: string[];
}
