import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

interface Manifest {
  schemaVersion: string;
  contentVersion: string;
  integrity: Record<string, string>;
}

interface Catalog {
  manifest: Manifest;
  cases: Array<{ slug: string; bodyAsset: string }>;
  lessons: Array<{ id: string; slug: string; bodyAsset: string }>;
}

const projectRoot = process.cwd();
const curriculumRoot = resolve(process.env.INFRAENV_CURRICULUM_DIR ?? join(projectRoot, "..", "infraenv-curriculum"));
const profileRoot = join(curriculumRoot, "dist", "profiles", "easyinfra");
const generatedRoot = resolve(projectRoot, "src", "generated");
const finalTargetRoot = resolve(generatedRoot, "curriculum");
mkdirSync(generatedRoot, { recursive: true });
const targetRoot = mkdtempSync(join(generatedRoot, ".curriculum-sync-"));
const expectedTargetPrefix = `${generatedRoot}${sep}`;
let snapshotInstalled = false;
process.on("exit", () => { if (!snapshotInstalled && existsSync(targetRoot)) rmSync(targetRoot, { recursive: true, force: true }); });

if (!targetRoot.startsWith(expectedTargetPrefix)) throw new Error(`Refusing to replace unexpected target: ${targetRoot}`);

const catalogPath = join(profileRoot, "catalog.json");
const manifestPath = join(profileRoot, "content-manifest.json");
if (!existsSync(catalogPath) || !existsSync(manifestPath)) {
  throw new Error(`Curriculum profile is missing. Run npm run build in ${curriculumRoot} first.`);
}

const sha256 = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");
const normalizeDigest = (value: string) => value.toLowerCase().replace(/^sha256[:-]/, "");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Manifest;
const catalog = JSON.parse(readFileSync(catalogPath, "utf8")) as Catalog;

if (catalog.manifest.schemaVersion !== manifest.schemaVersion || catalog.manifest.contentVersion !== manifest.contentVersion) {
  throw new Error("catalog.json and content-manifest.json versions do not match.");
}

for (const [asset, expectedDigest] of Object.entries(manifest.integrity ?? {})) {
  const candidates = [join(profileRoot, asset), join(curriculumRoot, "content", asset), join(curriculumRoot, asset), join(curriculumRoot, "dist", asset)];
  const source = candidates.find(existsSync);
  if (!source) throw new Error(`Manifest asset is missing: ${asset}`);
  const actual = sha256(source);
  if (actual !== normalizeDigest(expectedDigest)) throw new Error(`Checksum mismatch for ${asset}: expected ${expectedDigest}, received sha256:${actual}`);
}

cpSync(catalogPath, join(targetRoot, "catalog.json"));
cpSync(manifestPath, join(targetRoot, "content-manifest.json"));
cpSync(join(profileRoot, "mdx"), join(targetRoot, "mdx"), { recursive: true });
const contentLicensePath = join(curriculumRoot, "LICENSE-CONTENT");
if (!existsSync(contentLicensePath)) throw new Error(`Curriculum content license is missing: ${contentLicensePath}`);
cpSync(contentLicensePath, join(targetRoot, "LICENSE-CONTENT"));

const catalogHash = sha256(catalogPath);
const copiedCatalogHash = sha256(join(targetRoot, "catalog.json"));
const manifestHash = sha256(manifestPath);
const copiedManifestHash = sha256(join(targetRoot, "content-manifest.json"));
if (catalogHash !== copiedCatalogHash || manifestHash !== copiedManifestHash) throw new Error("Copied curriculum aggregate failed checksum verification.");

const safeBodyAsset = (asset: string, expectedPrefix: "mdx/cases/" | "mdx/lessons/") => {
  const normalized = asset.replaceAll("\\", "/");
  if (!normalized.startsWith(expectedPrefix) || normalized.includes("../") || !normalized.endsWith(".mdx")) throw new Error(`Unsafe curriculum bodyAsset: ${asset}`);
  const target = resolve(targetRoot, ...normalized.split("/"));
  if (!target.startsWith(`${targetRoot}${sep}`) || !existsSync(target)) throw new Error(`Curriculum bodyAsset is missing from snapshot: ${asset}`);
  return normalized;
};

const casesWithBodies = catalog.cases.map((item) => ({ ...item, bodyAsset: safeBodyAsset(item.bodyAsset, "mdx/cases/") }));
const lessonsWithBodies = catalog.lessons.map((item) => ({ ...item, bodyAsset: safeBodyAsset(item.bodyAsset, "mdx/lessons/") }));

const lockedAssets: Record<string, string> = {};
for (const [asset, expectedDigest] of Object.entries(manifest.integrity).filter(([asset]) => asset.startsWith("mdx/"))) {
  const normalized = safeBodyAsset(asset, asset.startsWith("mdx/cases/") ? "mdx/cases/" : "mdx/lessons/");
  const actual = sha256(join(targetRoot, ...normalized.split("/")));
  if (actual !== normalizeDigest(expectedDigest)) throw new Error(`Copied MDX checksum mismatch for ${asset}`);
  lockedAssets[normalized] = actual;
}

const quote = (value: string) => JSON.stringify(value);
const caseLoaders = casesWithBodies.map((item) => `  ${quote(item.slug)}: () => import(${quote(`./${item.bodyAsset}`)}),`).join("\n");
const lessonLoaders = lessonsWithBodies.map((item) => `  ${quote(item.id)}: () => import(${quote(`./${item.bodyAsset}`)}),`).join("\n");
const loaderSource = `// DO NOT EDIT — generated by npm run content:sync from infraenv-curriculum ${manifest.contentVersion}.\nimport type { ComponentType } from "react";\n\ntype MdxModule = { default: ComponentType };\n\nexport const caseContentLoaders: Record<string, () => Promise<MdxModule>> = {\n${caseLoaders}\n};\n\nexport const lessonContentLoaders: Record<string, () => Promise<MdxModule>> = {\n${lessonLoaders}\n};\n`;
writeFileSync(join(targetRoot, "content-loaders.ts"), loaderSource, "utf8");
const sourceProfileLabel = relative(projectRoot, profileRoot).split(sep).join("/");
writeFileSync(join(targetRoot, "ATTRIBUTION.md"), `<!-- DO NOT EDIT: generated by npm run content:sync -->\n# Attribution\n\nThe curriculum catalog and MDX in this directory are copied from **InfraEnv Curriculum** \`${manifest.contentVersion}\` at \`${sourceProfileLabel}\`. They are licensed under Creative Commons Attribution 4.0 International; see \`LICENSE-CONTENT\`. They are not relicensed by EasyInfra's root MIT license.\n`, "utf8");
lockedAssets["content-loaders.ts"] = sha256(join(targetRoot, "content-loaders.ts"));
lockedAssets["LICENSE-CONTENT"] = sha256(join(targetRoot, "LICENSE-CONTENT"));
lockedAssets["ATTRIBUTION.md"] = sha256(join(targetRoot, "ATTRIBUTION.md"));
writeFileSync(join(targetRoot, "snapshot-lock.json"), `${JSON.stringify({
  doNotEdit: true,
  schemaVersion: manifest.schemaVersion,
  contentVersion: manifest.contentVersion,
  catalogSha256: catalogHash,
  manifestSha256: manifestHash,
  assets: Object.fromEntries(Object.entries(lockedAssets).sort(([left], [right]) => left.localeCompare(right, "en"))),
}, null, 2)}\n`, "utf8");

writeFileSync(join(targetRoot, "SNAPSHOT.md"), `<!-- DO NOT EDIT: generated by npm run content:sync -->\n# Curriculum snapshot\n\n- Source: \`@infraenv/curriculum\`\n- Content version: \`${manifest.contentVersion}\`\n- Schema version: \`${manifest.schemaVersion}\`\n- Catalog SHA-256: \`${catalogHash}\`\n- Source profile: \`${sourceProfileLabel}\`\n- Content license: CC BY 4.0 (see \`LICENSE-CONTENT\` and \`ATTRIBUTION.md\`)\n\nThe copied curriculum catalog and MDX are not covered by EasyInfra's root MIT license.\n`, "utf8");

const backupRoot = resolve(generatedRoot, `.curriculum-backup-${process.pid}`);
if (existsSync(backupRoot)) rmSync(backupRoot, { recursive: true, force: true });
try {
  if (existsSync(finalTargetRoot)) renameSync(finalTargetRoot, backupRoot);
  renameSync(targetRoot, finalTargetRoot);
  snapshotInstalled = true;
  if (existsSync(backupRoot)) rmSync(backupRoot, { recursive: true, force: true });
} catch (error) {
  if (!existsSync(finalTargetRoot) && existsSync(backupRoot)) renameSync(backupRoot, finalTargetRoot);
  throw error;
}

console.log(`Synced curriculum ${manifest.contentVersion}: ${catalog.cases.length} cases, ${catalog.lessons.length} lessons, sha256:${catalogHash}.`);
