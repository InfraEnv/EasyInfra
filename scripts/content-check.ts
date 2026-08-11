import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { caseStudies, knowledgeNodes, learningTopics, softwareTools } from "../src/content/index";
import { chapters, courses, curriculumCatalog, curriculumManifest, labs, lessons, scenarios } from "../src/content/courseware";
import overlays from "../src/content/presentation-overlays.json";

const failures: string[] = [];
const sha256 = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");
const unique = (label: string, values: string[]) => {
  const seen = new Set<string>();
  values.forEach((value) => { if (seen.has(value)) failures.push(`${label} duplicated: ${value}`); seen.add(value); });
};
const requireId = (label: string, value: string, ids: Set<string>) => { if (!ids.has(value)) failures.push(`${label} references missing id: ${value}`); };
const requireHttps = (label: string, value: string | undefined) => { if (value && !value.startsWith("https://")) failures.push(`${label} must use https: ${value}`); };

unique("learning topic", learningTopics.map((item) => item.id));
unique("knowledge node", knowledgeNodes.map((item) => item.id));
unique("software tool id", softwareTools.map((item) => item.id));
unique("software tool slug", softwareTools.map((item) => item.slug));
unique("case study id", caseStudies.map((item) => item.id));
unique("case study slug", caseStudies.map((item) => item.slug));
unique("course", courses.map((item) => item.id));
unique("chapter", chapters.map((item) => item.id));
unique("lesson", lessons.map((item) => item.id));
unique("lab", labs.map((item) => item.id));
unique("scenario", scenarios.map((item) => `${item.id}@${item.version}`));

for (const [label, id, entries] of [
  ["course", "course:ai-infra-operations", courses],
  ["chapter", "chapter:distributed-training-diagnostics", chapters],
  ["lesson", "lesson:find-slow-worker", lessons],
  ["lab", "lab:find-slow-worker", labs],
  ["scenario", "scenario:slow-worker-bandwidth-drop", scenarios],
] as const) {
  if (!entries.some((entry) => entry.id === id)) failures.push(`required ${label} is missing: ${id}`);
}

if (learningTopics.length !== 27) failures.push(`expected 27 learning topics, received ${learningTopics.length}`);
if (knowledgeNodes.length < 45) failures.push(`expected at least 45 knowledge nodes, received ${knowledgeNodes.length}`);
if (softwareTools.length !== 44) failures.push(`expected 44 software tools, received ${softwareTools.length}`);
if (caseStudies.length !== 5) failures.push(`expected 5 case studies, received ${caseStudies.length}`);
if (curriculumCatalog.topics.length !== 27) failures.push(`snapshot expected 27 topics, received ${curriculumCatalog.topics.length}`);
if (curriculumCatalog.concepts.length !== 57) failures.push(`snapshot expected 57 concepts, received ${curriculumCatalog.concepts.length}`);
if (curriculumCatalog.tools.length !== 44) failures.push(`snapshot expected 44 tools, received ${curriculumCatalog.tools.length}`);
if (curriculumCatalog.cases.length !== 5) failures.push(`snapshot expected 5 cases, received ${curriculumCatalog.cases.length}`);
const overlayConceptSlugs = new Set(Object.keys(overlays.knowledge));
const overlayToolSlugs = new Set(Object.keys(overlays.software));
(curriculumCatalog.concepts as unknown as Array<{ slug: string }>).forEach((item) => { if (!overlayConceptSlugs.has(item.slug)) failures.push(`concept missing EasyInfra position overlay: ${item.slug}`); });
(curriculumCatalog.tools as unknown as Array<{ slug: string }>).forEach((item) => { if (!overlayToolSlugs.has(item.slug)) failures.push(`tool missing EasyInfra presentation overlay: ${item.slug}`); });
if (overlayConceptSlugs.size !== curriculumCatalog.concepts.length) failures.push("knowledge overlay count does not match curriculum concepts");
if (overlayToolSlugs.size !== curriculumCatalog.tools.length) failures.push("software overlay count does not match curriculum tools");
if (curriculumManifest.contentVersion !== "0.1.0-alpha.0") failures.push(`unexpected curriculum version: ${curriculumManifest.contentVersion}`);
const snapshotRoot = join(process.cwd(), "src", "generated", "curriculum");
const snapshotLock = JSON.parse(readFileSync(join(snapshotRoot, "snapshot-lock.json"), "utf8")) as { doNotEdit: boolean; contentVersion: string; catalogSha256: string; manifestSha256: string; assets: Record<string, string> };
if (!snapshotLock.doNotEdit) failures.push("curriculum snapshot lock must be marked DO NOT EDIT");
if (snapshotLock.contentVersion !== curriculumManifest.contentVersion) failures.push("curriculum snapshot lock version does not match catalog");
if (snapshotLock.catalogSha256 !== sha256(join(snapshotRoot, "catalog.json"))) failures.push("curriculum catalog snapshot checksum mismatch");
if (snapshotLock.manifestSha256 !== sha256(join(snapshotRoot, "content-manifest.json"))) failures.push("curriculum manifest snapshot checksum mismatch");
Object.entries(snapshotLock.assets).forEach(([asset, expected]) => {
  const target = resolve(snapshotRoot, ...asset.replaceAll("\\", "/").split("/"));
  if (!target.startsWith(`${resolve(snapshotRoot)}${sep}`)) failures.push(`snapshot lock contains unsafe asset path: ${asset}`);
  else {
    try { if (sha256(target) !== expected) failures.push(`curriculum generated asset checksum mismatch: ${asset}`); }
    catch { failures.push(`curriculum generated asset is missing: ${asset}`); }
  }
});
const normalizeDigest = (value: string) => value.toLowerCase().replace(/^sha256[:-]/, "");
Object.entries(curriculumManifest.integrity).filter(([asset]) => asset.startsWith("mdx/")).forEach(([asset, digest]) => {
  if (snapshotLock.assets[asset] !== normalizeDigest(digest)) failures.push(`curriculum MDX is not locked to manifest digest: ${asset}`);
});
for (const requiredAsset of ["content-loaders.ts", "LICENSE-CONTENT", "ATTRIBUTION.md"]) {
  if (!snapshotLock.assets[requiredAsset]) failures.push(`curriculum generated asset is not locked: ${requiredAsset}`);
}

const resolveBodyAsset = (asset: string, prefix: "mdx/cases/" | "mdx/lessons/") => {
  const normalized = asset.replaceAll("\\", "/");
  if (!normalized.startsWith(prefix) || normalized.includes("../") || !normalized.endsWith(".mdx")) {
    failures.push(`unsafe curriculum bodyAsset: ${asset}`);
    return null;
  }
  const target = resolve(snapshotRoot, ...normalized.split("/"));
  if (!target.startsWith(`${resolve(snapshotRoot)}${sep}`)) {
    failures.push(`curriculum bodyAsset escapes snapshot: ${asset}`);
    return null;
  }
  return target;
};

const namespaces: Array<[string, Array<{ id: string }>]> = [
  ["topic:", curriculumCatalog.topics as Array<{ id: string }>],
  ["concept:", curriculumCatalog.concepts as Array<{ id: string }>],
  ["tool:", curriculumCatalog.tools as Array<{ id: string }>],
  ["case:", curriculumCatalog.cases as Array<{ id: string }>],
  ["course:", courses], ["chapter:", chapters], ["lesson:", lessons], ["lab:", labs], ["scenario:", scenarios],
];
namespaces.forEach(([prefix, entries]) => entries.forEach((entry) => { if (!entry.id.startsWith(prefix)) failures.push(`${entry.id} must use ${prefix} namespace`); }));

const topicIds = new Set(learningTopics.map((item) => item.id));
const nodeIds = new Set(knowledgeNodes.map((item) => item.id));
const toolIds = new Set(softwareTools.map((item) => item.id));
const caseIds = new Set(caseStudies.map((item) => item.id));

learningTopics.forEach((item) => {
  item.prerequisiteIds.forEach((id) => requireId(`topic ${item.id}`, id, topicIds));
  item.knowledgeIds.forEach((id) => requireId(`topic ${item.id}`, id, nodeIds));
  item.caseIds.forEach((id) => requireId(`topic ${item.id}`, id, caseIds));
  if (!item.resources.some((resource) => resource.type === "primary")) failures.push(`topic ${item.id} has no primary resource`);
  if (item.resources.length > 3) failures.push(`topic ${item.id} has more than 3 resources`);
  item.resources.forEach((resource) => requireHttps(`topic ${item.id}`, resource.url));
});

knowledgeNodes.forEach((item) => {
  item.prerequisites.forEach((id) => requireId(`node ${item.id}`, id, nodeIds));
  item.next.forEach((id) => requireId(`node ${item.id}`, id, nodeIds));
  item.resourceIds.forEach((id) => requireId(`node ${item.id}`, id, topicIds));
  item.toolIds.forEach((id) => requireId(`node ${item.id}`, id, toolIds));
  item.caseIds.forEach((id) => requireId(`node ${item.id}`, id, caseIds));
});

softwareTools.forEach((item) => {
  requireHttps(`tool ${item.slug} website`, item.website);
  requireHttps(`tool ${item.slug} docs`, item.docs);
  requireHttps(`tool ${item.slug} github`, item.github);
  item.knowledgeIds.forEach((id) => requireId(`tool ${item.slug}`, id, nodeIds));
  item.caseIds.forEach((id) => requireId(`tool ${item.slug}`, id, caseIds));
});

caseStudies.forEach((item) => {
  item.prerequisiteIds.forEach((id) => requireId(`case ${item.slug}`, id, topicIds));
  item.toolIds.forEach((id) => requireId(`case ${item.slug}`, id, toolIds));
  const body = resolveBodyAsset(item.bodyAsset, "mdx/cases/");
  const content = body ? readFileSync(body, "utf8") : "";
  ["Overview", "Learning Goals", "Prerequisites", "Environment", "Step-by-step Guide", "Expected Output", "Visualization", "Common Errors", "Next Steps"].forEach((heading) => {
    if (!content.includes(`## ${heading}`)) failures.push(`case ${item.slug} missing section: ${heading}`);
  });
});

const courseIds = new Set(courses.map((item) => item.id));
const chapterIds = new Set(chapters.map((item) => item.id));
const lessonIds = new Set(lessons.map((item) => item.id));
const labIds = new Set(labs.map((item) => item.id));
const scenarioVersions = new Set(scenarios.map((item) => `${item.id}@${item.version}`));
chapters.forEach((item) => { requireId(`chapter ${item.id}`, item.courseId, courseIds); item.lessonIds.forEach((id) => requireId(`chapter ${item.id}`, id, lessonIds)); });
courses.forEach((item) => item.chapterIds.forEach((id) => requireId(`course ${item.id}`, id, chapterIds)));
lessons.forEach((item) => {
  requireId(`lesson ${item.id}`, item.chapterId, chapterIds);
  item.labIds.forEach((id) => requireId(`lesson ${item.id}`, id, labIds));
  const body = resolveBodyAsset(item.bodyAsset, "mdx/lessons/");
  if (body) { try { readFileSync(body, "utf8"); } catch { failures.push(`lesson body missing: ${body}`); } }
});
labs.forEach((item) => {
  requireId(`lab ${item.id}`, item.lessonId, lessonIds);
  if (!scenarioVersions.has(`${item.scenarioRef.id}@${item.scenarioRef.version}`)) failures.push(`lab ${item.id} references missing scenario version`);
  if (item.id === "lab:find-slow-worker") {
    if (item.simulationLevel !== "S2") failures.push(`first alpha lab must be S2: ${item.id}`);
    if (item.requirements.realGpuRequired) failures.push(`alpha lab must not require a real GPU: ${item.id}`);
    if (item.requirements.networkAccessDuringLab) failures.push(`sandbox lab must not require network access: ${item.id}`);
  }
});

const labSource = readFileSync(join(process.cwd(), "src", "app", "lab", "page.tsx"), "utf8");
if (/git clone|npm install .*simulator|pip install .*simulator/i.test(labSource)) failures.push("lab page contains a fake simulator install command");

if (failures.length) {
  console.error(failures.map((failure) => `• ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Content OK: ${learningTopics.length} topics, ${knowledgeNodes.length} nodes, ${softwareTools.length} tools, ${caseStudies.length} cases, ${courses.length} course, ${labs.length} lab.`);
