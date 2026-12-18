#!/usr/bin/env node
/**
 * Zero-dependency CLI wrapper for @cxo-dev/ai-wrapped.
 * Delegates strictly to the inspectable local stdlib Python extractor & local web server.
 * Zero network calls, zero uploads.
 */
import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const script = resolve(root, "scripts/extract.py");
const webDir = resolve(root, "web");
const userArgs = process.argv.slice(2);
const hasMode = userArgs.some((a) => a === "--serve" || a === "--serve-only" || a === "--no-serve");
const args = [script, "--web-dir", webDir, ...(hasMode ? [] : ["--serve"]), ...userArgs];

const py = process.platform === "win32" ? "python" : "python3";
const child = spawn(py, args, { stdio: "inherit" });

child.on("error", (err) => {
  console.error(`Failed to launch ${py}: ${err.message}`);
  console.error("Make sure Python 3 is installed, or run: python3 scripts/extract.py --serve");
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
