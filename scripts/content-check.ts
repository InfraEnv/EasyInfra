import { readFileSync } from "node:fs";
import { join } from "node:path";
import { caseStudies, knowledgeNodes, learningTopics, softwareTools } from "../src/content/index";

const failures: string[] = [];
const unique = (label: string, values: string[]) => {
  const seen = new Set<string>();
  values.forEach((value) => { if (seen.has(value)) failures.push(`${label} duplicated: ${value}`); seen.add(value); });
};
const requireId = (label: string, value: string, ids: Set<string>) => { if (!ids.has(value)) failures.push(`${label} references missing id: ${value}`); };
const requireHttps = (label: string, value: string | undefined) => { if (value && !value.startsWith("https://")) failures.push(`${label} must use https: ${value}`); };

unique("learning topic", learningTopics.map((item) => item.id));
unique("knowledge node", knowledgeNodes.map((item) => item.id));
unique("software tool", softwareTools.map((item) => item.slug));
unique("case study", caseStudies.map((item) => item.slug));

if (learningTopics.length !== 27) failures.push(`expected 27 learning topics, received ${learningTopics.length}`);
if (knowledgeNodes.length < 45) failures.push(`expected at least 45 knowledge nodes, received ${knowledgeNodes.length}`);
if (softwareTools.length !== 44) failures.push(`expected 44 software tools, received ${softwareTools.length}`);
if (caseStudies.length !== 5) failures.push(`expected 5 case studies, received ${caseStudies.length}`);

const topicIds = new Set(learningTopics.map((item) => item.id));
const nodeIds = new Set(knowledgeNodes.map((item) => item.id));
const toolIds = new Set(softwareTools.map((item) => item.slug));
const caseIds = new Set(caseStudies.map((item) => item.slug));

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
  const content = readFileSync(join(process.cwd(), "src", "content", "cases", `${item.slug}.mdx`), "utf8");
  ["Overview", "Learning Goals", "Prerequisites", "Environment", "Step-by-step Guide", "Expected Output", "Visualization", "Common Errors", "Next Steps"].forEach((heading) => {
    if (!content.includes(`## ${heading}`)) failures.push(`case ${item.slug} missing section: ${heading}`);
  });
});

const labSource = readFileSync(join(process.cwd(), "src", "app", "lab", "page.tsx"), "utf8");
if (/git clone|npm install .*simulator|pip install .*simulator/i.test(labSource)) failures.push("lab page contains a fake simulator install command");

if (failures.length) {
  console.error(failures.map((failure) => `• ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Content OK: ${learningTopics.length} topics, ${knowledgeNodes.length} nodes, ${softwareTools.length} tools, ${caseStudies.length} cases.`);

