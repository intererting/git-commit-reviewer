#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// npm postinstall 运行时当前目录即为项目根目录
const targetRoot = process.cwd();

const gitDir = path.join(targetRoot, '.git');
const hooksDir = path.join(gitDir, 'hooks');
const hookSrc = path.join(__dirname, 'hooks', 'post-commit');
const hookDest = path.join(hooksDir, 'post-commit');

if (!fs.existsSync(gitDir)) {
  console.warn('⚠️  git-commit-reviewer: .git not found, skip hook install');
  process.exit(0);
}

// Create hooks dir if not exist
fs.mkdirSync(hooksDir, { recursive: true });

// Copy hook file
fs.copyFileSync(hookSrc, hookDest);

// Make executable on unix/linux/mac
fs.chmodSync(hookDest, 0o755);

console.log('✅ git-commit-reviewer: post-commit hook installed to ' + hookDest);
