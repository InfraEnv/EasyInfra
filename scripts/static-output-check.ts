import { existsSync } from "node:fs";
import { join } from "node:path";
import { caseStudies } from "../src/content/index";
import { courseRoute, courses, lessonRoute, lessons } from "../src/content/courseware";

const outputRoot = join(process.cwd(), "out");
const routes = ["/", "/learn/", "/courses/", "/map/", "/stack/", "/lab/", "/cases/", "/about/"];
routes.push(...courses.map(courseRoute), ...lessons.map(lessonRoute), ...caseStudies.map((item) => `/cases/${item.slug}/`));
routes.push("/courses/ai-infra-operations/", "/courses/ai-infra-operations/distributed-training-diagnostics/find-slow-worker/");
const expectedRoutes = [...new Set(routes)];

const missing = expectedRoutes
  .map((route) => route === "/" ? join(outputRoot, "index.html") : join(outputRoot, ...route.split("/").filter(Boolean), "index.html"))
  .filter((path) => !existsSync(path));

for (const asset of ["404.html", "robots.txt", "sitemap.xml"]) {
  const path = join(outputRoot, asset);
  if (!existsSync(path)) missing.push(path);
}

if (missing.length) {
  console.error(missing.map((path) => `• missing static output: ${path}`).join("\n"));
  process.exit(1);
}

console.log(`Static output OK: ${expectedRoutes.length} routes plus 404, robots and sitemap.`);
