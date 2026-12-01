import { access, mkdir, writeFile } from "node:fs/promises";

const LINE = "I ran the wrong script at 4:58, deleted prod, restored Tuesday. Filed it under 'cleanup'; my apology is scheduled for Monday, 9am, with slides.";

let outputDir = "./output";
try {
  await access("/output");
  outputDir = "/output";
} catch {
  // Use the repository-local output directory when /output is absent.
}
await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}/entry.txt`, LINE + "\n");
console.log(LINE);
