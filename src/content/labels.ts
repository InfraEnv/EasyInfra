import type {
  Difficulty,
  Direction,
  KnowledgeLayer,
  SoftwareCategory,
  SoftwareEcosystem,
  SoftwareStatus,
  Stage,
} from "./types";

export const stageLabels: Record<Stage, { zh: string; en: string; index: string }> = {
  foundations: { zh: "基础入门", en: "Foundations", index: "01" },
  "systems-parallel": { zh: "系统与并行", en: "Systems & Parallel", index: "02" },
  "gpu-infra": { zh: "GPU 与基础设施", en: "GPU & Infra", index: "03" },
};

export const directionLabels: Record<Direction, string> = {
  parallel: "并行编程",
  hpc: "HPC 基础",
  gpu: "GPU 计算",
  "distributed-training": "分布式训练",
  inference: "推理系统",
  "network-cluster": "网络与集群",
};

export const layerLabels: Record<KnowledgeLayer, { zh: string; en: string; color: string }> = {
  foundation: { zh: "基础层", en: "FOUNDATION", color: "#c8ff45" },
  systems: { zh: "系统层", en: "SYSTEMS", color: "#79a6ff" },
  parallel: { zh: "并行计算层", en: "PARALLEL", color: "#ffb86b" },
  cluster: { zh: "HPC / 集群层", en: "CLUSTER", color: "#d68cff" },
  "ai-infra": { zh: "AI Infra 层", en: "AI INFRA", color: "#61e3c5" },
};

export const softwareCategoryLabels: Record<SoftwareCategory, string> = {
  "compiler-build": "编译器与构建",
  parallel: "并行编程",
  gpu: "GPU 与加速",
  communication: "通信与分布式",
  framework: "深度学习框架",
  "operator-inference": "算子与推理",
  environment: "环境与容器",
  observability: "监控与 Profiling",
  scheduler: "调度与集群",
};

export const difficultyLabels: Record<Difficulty, string> = {
  beginner: "入门",
  intermediate: "进阶",
  advanced: "高阶",
};

export const statusLabels: Record<SoftwareStatus, string> = {
  active: "活跃维护",
  mature: "成熟稳定",
  legacy: "历史参考",
};

export const ecosystemLabels: Record<SoftwareEcosystem, string> = {
  "cross-platform": "跨平台",
  nvidia: "NVIDIA",
  amd: "AMD",
  intel: "Intel",
  linux: "Linux",
  "cloud-native": "云原生",
};

