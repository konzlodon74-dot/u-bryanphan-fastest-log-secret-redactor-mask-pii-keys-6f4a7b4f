import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, basename, extname } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
let text = readFileSync(join(inDir, name), "utf8");
if (text.includes("_")) text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
if (text.includes("@")) text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
if (/\d/.test(text)) text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
const outPath = join(outDir, basename(name, extname(name)) + ".out");
try { writeFileSync(outPath, text, "utf8"); }
catch { mkdirSync(outDir, { recursive: true }); writeFileSync(outPath, text, "utf8"); }
