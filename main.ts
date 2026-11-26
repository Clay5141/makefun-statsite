// 华数观察（中国国家统计站）· make.fun 交付程序
// 作用：把仓库内的 app/（静态站点）与 screenshots/（站点截图）复制到输出目录，
// 再调用 kit 提供的 buildDossier 生成 dossier.json，供平台评分与评委阅读。
// 输出目录：评分环境为 /output，本地验证时用环境变量 MAKEFUN_OUTPUT_DIR 指定。
// 仅使用 Node 标准库；vendor/makefun-frontend.ts 为 kit 原文件，保持不变。

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(name) {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

const dossierText = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossierText);
console.log(`dossier.json written to ${outputDir} (${dossierText.length} bytes)`);
