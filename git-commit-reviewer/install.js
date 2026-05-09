#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// npm postinstall sets INIT_CWD to the consumer's project root;
// fall back to process.cwd() if unset (e.g. running directly)
const targetRoot = process.env.INIT_CWD || process.cwd();

const gitDir = path.join(targetRoot, '.git');
const hooksDir = path.join(gitDir, 'hooks');
const hookSrc = path.join(__dirname, 'hooks', 'post-commit');
const hookDest = path.join(hooksDir, 'post-commit');

if (!fs.existsSync(gitDir)) {
  console.warn('git-commit-reviewer: .git not found, skip hook install');
  process.exit(0);
}

// Ensure .git/hooks exists before copying
fs.mkdirSync(hooksDir, { recursive: true });

// Install the post-commit hook into the target repo
fs.copyFileSync(hookSrc, hookDest);

// Make executable (relevant on macOS/Linux/WSL/Git Bash)
fs.chmodSync(hookDest, 0o755);

console.log('git-commit-reviewer: post-commit hook installed to ' + hookDest);
