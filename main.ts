// Gravity Flip — entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// What it does: copies POST.json from this repository into the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), creating the directory
// if it does not exist yet. POST.json names the X post that is this entry.
//
// Standard library only, no network access.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const postPath = join(repoRoot, "POST.json");

// Validate the entry file first: it must be a JSON object with a url.
const post = JSON.parse(readFileSync(postPath, "utf8"));
if (!post || typeof post !== "object" || typeof post.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
console.log(`Copied POST.json to ${join(outputDir, "POST.json")} (post: ${post.url})`);
