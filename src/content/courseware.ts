import snapshot from "@/generated/curriculum/catalog.json";

export interface CurriculumManifest {
  schemaVersion: string;
  contentVersion: string;
  defaultLocale: "zh-CN";
  supportedLocales: string[];
  integrity: Record<string, string>;
}

export interface CourseDefinition {
  id: string;
  slug: string;
  title: string;
  englishTitle: string;
  summary: string;
  audience: string;
  chapterIds: string[];
}

export interface ChapterDefinition {
  id: string;
  slug: string;
  courseId: string;
  title: string;
  englishTitle: string;
  summary: string;
  lessonIds: string[];
}

export interface LessonDefinition {
  id: string;
  slug: string;
  chapterId: string;
  title: string;
  englishTitle: string;
  summary: string;
  bodyAsset: string;
  duration: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  prerequisiteTopicIds: string[];
  teachesConceptIds: string[];
  usesToolIds: string[];
  labIds: string[];
}

export interface RuntimeRequirements {
  node: string;
  docker: string;
  operatingSystems: string[];
  cpuCores: number;
  memoryMiB: number;
  diskMiB: number;
  realGpuRequired: boolean;
  networkAccessDuringLab: boolean;
}

export interface LabCommand {
  value: string;
  shell?: string;
}

export interface LabStep {
  id: string;
  order: number;
  kind: "shell" | "infraenv-cli" | "web-ui" | "observe" | "answer" | string;
  title: string;
  instruction: string;
  command?: string | LabCommand;
  expectedObservation?: string;
  hint?: string;
}

export type DeclarativeValidator = Record<string, unknown> & { id?: string; type?: string; kind?: string; description?: string };

export interface LabDefinition {
  id: string;
  slug: string;
  title: string;
  lessonId: string;
  scenarioRef: { id: string; version: string };
  simulationLevel: "S0" | "S1" | "S2" | "S3" | "S4";
  requirements: RuntimeRequirements;
  allowedUiActions: string[];
  steps: LabStep[];
  validators: DeclarativeValidator[];
}

export interface ScenarioDefinition {
  id: string;
  version: string;
  title: string;
  seed: number;
  minRuntimeVersion: string;
  requiredCapabilities: string[];
  cluster: Record<string, unknown>;
  job: Record<string, unknown>;
  events: Array<Record<string, unknown>>;
  clock: "deterministic-virtual";
  causalModel: Array<{ from: string; to: string; relation: string }>;
}

export interface CurriculumCatalog {
  manifest: CurriculumManifest;
  topics: Array<Record<string, unknown>>;
  concepts: Array<Record<string, unknown>>;
  tools: Array<Record<string, unknown>>;
  cases: Array<Record<string, unknown>>;
  courses: CourseDefinition[];
  chapters: ChapterDefinition[];
  lessons: LessonDefinition[];
  labs: LabDefinition[];
  scenarios: ScenarioDefinition[];
}

export const curriculumCatalog = snapshot as unknown as CurriculumCatalog;
export const curriculumManifest = curriculumCatalog.manifest;
export const courses = curriculumCatalog.courses;
export const chapters = curriculumCatalog.chapters;
export const lessons = curriculumCatalog.lessons;
export const labs = curriculumCatalog.labs;
export const scenarios = curriculumCatalog.scenarios;

export const courseMap = new Map(courses.map((item) => [item.id, item]));
export const chapterMap = new Map(chapters.map((item) => [item.id, item]));
export const lessonMap = new Map(lessons.map((item) => [item.id, item]));
export const labMap = new Map(labs.map((item) => [item.id, item]));

export function courseForChapter(chapter: ChapterDefinition) {
  return courseMap.get(chapter.courseId);
}

export function chapterForLesson(lesson: LessonDefinition) {
  return chapterMap.get(lesson.chapterId);
}

export function labForLesson(lesson: LessonDefinition) {
  return lesson.labIds.map((id) => labMap.get(id)).find(Boolean);
}

export function courseRoute(course: CourseDefinition) {
  return `/courses/${course.slug}/`;
}

export function lessonRoute(lesson: LessonDefinition) {
  const chapter = chapterForLesson(lesson);
  const course = chapter ? courseForChapter(chapter) : undefined;
  return course && chapter ? `/courses/${course.slug}/${chapter.slug}/${lesson.slug}/` : "/courses/";
}

export function commandValue(command: string | LabCommand) {
  return typeof command === "string" ? command : command.value;
}

export function validatorDescription(validator: DeclarativeValidator) {
  if (validator.description) return validator.description;
  const kind = String(validator.kind ?? validator.type ?? validator.id ?? "validation");
  const labels: Record<string, string> = {
    "observation-recorded": "已记录必需的命令观察",
    "target-inspected": "已检查指定的异常节点",
    "diagnosis-matches": "根因与目标判断正确",
    "fault-state": "目标故障已经清除",
    "metric-threshold": "关键指标已恢复到验收阈值",
  };
  return labels[kind] ?? kind.replaceAll("_", " ");
}
