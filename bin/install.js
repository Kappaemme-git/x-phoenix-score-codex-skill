#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, "..");
const sourceSkill = path.join(packageRoot, "skill", "x-phoenix-score");

function parseArgs(argv) {
  const args = {
    target: null,
    dryRun: false,
    help: false
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--help" || arg === "-h") {
      args.help = true;
    } else if (arg === "--dry-run") {
      args.dryRun = true;
    } else if (arg === "--target") {
      args.target = argv[index + 1];
      index += 1;
    } else if (arg.startsWith("--target=")) {
      args.target = arg.slice("--target=".length);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return args;
}

function defaultSkillsDir() {
  const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), ".codex");
  return path.join(codexHome, "skills");
}

function copyDirectory(source, destination, dryRun) {
  if (!fs.existsSync(source)) {
    throw new Error(`Missing bundled skill directory: ${source}`);
  }

  if (dryRun) {
    return;
  }

  fs.mkdirSync(destination, { recursive: true });
  fs.cpSync(source, destination, {
    recursive: true,
    force: true,
    errorOnExist: false
  });
}

function printHelp() {
  console.log(`Install the x-phoenix-score Codex skill.

Usage:
  npx x-phoenix-score-codex-skill
  install-x-phoenix-score

Options:
  --target <dir>  Install into a custom Codex skills directory.
                  Default: $CODEX_HOME/skills or ~/.codex/skills
  --dry-run       Show where the skill would be installed.
  -h, --help      Show this help message.
`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const skillsDir = args.target
    ? path.resolve(args.target)
    : defaultSkillsDir();
  const destination = path.join(skillsDir, "x-phoenix-score");

  copyDirectory(sourceSkill, destination, args.dryRun);

  const action = args.dryRun ? "Would install" : "Installed";
  console.log(`${action} x-phoenix-score to ${destination}`);
  console.log("Use it in Codex with: Use $x-phoenix-score to analyze this X post.");
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
