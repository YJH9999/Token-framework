#!/usr/bin/env node
// =============================================================================
// prepare-web.mjs —— 把仓库根目录的网页源码复制到 build/web（Capacitor webDir）
// 注：原文件在主工程里、未随仓库发布（release.sh 会调用它），此处为 v3.4.4 重建版。
//     同步清单与 publish.sh 保持一致：index.html / app.js / styles.css / sync.js /
//     data/ / lib/，不携带 node_modules、release、教材照片等无关内容。
// =============================================================================
import { cpSync, mkdirSync, rmSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dest = join(root, 'build', 'web');

const FILES = ['index.html', 'app.js', 'styles.css', 'sync.js'];
const DIRS = ['data', 'lib'];

mkdirSync(dest, { recursive: true });
// 清掉旧内容（保留 build/web 目录本身），避免残留已删除的文件
for (const name of readdirSync(dest)) {
  rmSync(join(dest, name), { recursive: true, force: true });
}

for (const f of FILES) {
  if (!existsSync(join(root, f))) { console.error(`✗ 缺少 ${f}`); process.exit(1); }
  cpSync(join(root, f), join(dest, f));
}
for (const d of DIRS) {
  if (!existsSync(join(root, d))) { console.error(`✗ 缺少 ${d}/`); process.exit(1); }
  cpSync(join(root, d), join(dest, d), { recursive: true });
}

const count = (dir) => {
  let n = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    n += statSync(p).isDirectory() ? count(p) : 1;
  }
  return n;
};
console.log(`✓ 已复制到 build/web：${FILES.join(', ')} + ${DIRS.join('/')}（共 ${count(dest)} 个文件）`);
