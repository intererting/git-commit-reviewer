#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Resolve target project root
// install.js is at node_modules/pkg/install.js
// __dirname = node_modules/pkg/, project root = ../../ from there
const installDir = path.resolve(__dirname);
// npm install -D -> node_modules/pkg/
// npm link -> symlink, need realpath
let targetRoot;
if (installDir.includes('node_modules')) {
  // Normal npm install case: __dirname = node_modules/pkg/
  // Going up 2 levels: node_modules/pkg/ -> node_modules/ -> project root
  targetRoot = path.resolve(installDir, '../..');
} else if (process.env.INIT_CWD) {
  // npm script's original working directory
  targetRoot = process.env.INIT_CWD;
} else {
  targetRoot = process.cwd();
}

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
