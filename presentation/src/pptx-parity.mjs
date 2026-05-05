import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const runtimePackage =
  "C:/Users/yiwon/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/package.json";
const requireFromRuntime = createRequire(runtimePackage);
const artifact = await import(pathToFileURL(requireFromRuntime.resolve("@oai/artifact-tool")).href);

const root = "C:/Users/yiwon/Desktop/tibetan-kids-learning";
const pptxPath = `${root}/presentation/output/tibetan-kids-learning-2min-presentation.pptx`;
const outDir = `${root}/presentation/pptx-parity`;
await mkdir(outDir, { recursive: true });

const deck = await artifact.PresentationFile.importPptx(await readFile(pptxPath));
for (let i = 0; i < deck.slides.count; i += 1) {
  const png = await deck.slides.getItem(i).export({ format: "png" });
  await writeFile(`${outDir}/slide-${String(i + 1).padStart(2, "0")}.png`, Buffer.from(await png.arrayBuffer()));
}

console.log(`Imported saved PPTX and rendered ${deck.slides.count} slides to ${outDir}`);
process.exit(0);
