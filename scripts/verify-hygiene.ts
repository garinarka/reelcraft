import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const EM_DASH = '\u2014';
const SCAN_EXTENSIONS = new Set(['.md', '.ts', '.tsx', '.mjs', '.json']);
const IGNORED_DIRS = new Set(['.git', 'node_modules', 'out', 'dist', 'coverage']);

function walkFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, acc);
    } else if (SCAN_EXTENSIONS.has(path.extname(entry.name))) {
      if (entry.name === 'package-lock.json') {
        continue;
      }
      acc.push(fullPath);
    }
  }
  return acc;
}

function checkEmDashes(repoRoot: string): string[] {
  const failures: string[] = [];
  for (const filePath of walkFiles(repoRoot)) {
    const content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes(EM_DASH)) {
      continue;
    }
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (line.includes(EM_DASH)) {
        const rel = path.relative(repoRoot, filePath);
        failures.push(`${rel}:${idx + 1} contains forbidden em dash (\\u2014)`);
      }
    });
  }
  return failures;
}

function checkTrackedEnv(repoRoot: string): string[] {
  try {
    const tracked = execFileSync('git', ['ls-files', '.env', '.env.local'], {
      cwd: repoRoot,
      encoding: 'utf8',
    }).trim();
    if (tracked.length > 0) {
      return [`Secret hygiene violation: tracked env file(s) detected: ${tracked}`];
    }
  } catch {
    // Non-git environment fallback: skip git ls-files check cleanly.
  }
  return [];
}

function main(): void {
  const repoRoot = process.cwd();
  const failures = [...checkEmDashes(repoRoot), ...checkTrackedEnv(repoRoot)];

  if (failures.length > 0) {
    console.error('Hygiene verification FAILED:');
    for (const failure of failures) {
      console.error(`  - ${failure}`);
    }
    process.exit(1);
  }

  console.log('Hygiene verification PASSED (zero em dashes, zero tracked .env files).');
}

main();
