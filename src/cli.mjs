#!/usr/bin/env node
/**
 * 奇思妙想实验室 · 猫猫徽章 CLI 工具
 *
 * 用法：
 *   node src/cli.mjs build
 *     生成全部预设静态 SVG 徽章至 badges/ 与 dist/badges/，并打包零依赖预览台 HTML
 *
 *   node src/cli.mjs generate --label FRAMEWORK --value "React 19" --color sky --scale 1 --out react-19.svg
 *     生成单枚自定义 SVG 徽章（不传 --out 则输出到 stdout）
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateBadgeWithMeta } from './badge.mjs';
import { PRESET_BADGES } from './presets.mjs';
import { PRESET_COLORS } from './colors.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        args[key] = next;
        i++;
      } else {
        args[key] = true;
      }
    } else {
      args._.push(token);
    }
  }
  return args;
}

/**
 * 将 src/ 下的纯 JS 模块内联打包进预览台 HTML，使其支持双击 file:// 直接离线运行，
 * 避免浏览器 ES Module CORS 限制，且与 Node / Cloudflare Pages Function 100% 同源。
 */
function buildInlineCoreBundle() {
  const files = ['colors.mjs', 'measure.mjs', 'badge.mjs', 'presets.mjs'];
  const chunks = files.map((file) => {
    let code = fs.readFileSync(path.join(__dirname, file), 'utf8');
    // 剥离模块间 import 与 export 关键字，封装在单一 IIFE 中暴露全局 CatBadgesAPI
    code = code.replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '');
    code = code.replace(/^export\s+(const|function)\s+/gm, '$1 ');
    return `// --- ${file} ---\n${code.trim()}`;
  });

  return [
    '(function (global) {',
    '"use strict";',
    ...chunks,
    'global.CatBadges = {',
    '  PRESET_COLORS,',
    '  PRESET_COLOR_MAP,',
    '  DEFAULT_COLOR,',
    '  PRESET_BADGES,',
    '  derivePalette,',
    '  resolveColorInput,',
    '  normalizeHex,',
    '  generateBadgeSvg,',
    '  generateBadgeWithMeta,',
    '  validateParams',
    '};',
    '})(window);'
  ].join('\n\n');
}

function buildAll() {
  const badgesDir = path.join(ROOT, 'badges');
  const distDir = path.join(ROOT, 'dist');
  const distBadgesDir = path.join(distDir, 'badges');

  fs.mkdirSync(badgesDir, { recursive: true });
  fs.mkdirSync(distBadgesDir, { recursive: true });

  const manifest = [];
  let totalBytes = 0;

  for (const preset of PRESET_BADGES) {
    const { svg, meta } = generateBadgeWithMeta({
      label: preset.label,
      value: preset.value,
      color: preset.color,
      scale: 1
    });
    const filename = `${preset.slug}.svg`;
    const content = svg + '\n';
    fs.writeFileSync(path.join(badgesDir, filename), content, 'utf8');
    fs.writeFileSync(path.join(distBadgesDir, filename), content, 'utf8');
    const bytes = Buffer.byteLength(content, 'utf8');
    totalBytes += bytes;
    manifest.push({
      slug: preset.slug,
      file: filename,
      url: `https://assets.shalr.asia/badges/${filename}`,
      category: preset.category,
      label: preset.label,
      value: preset.value,
      color: preset.color,
      width: meta.renderWidth,
      height: meta.renderHeight,
      bytes
    });
  }

  const manifestJson = JSON.stringify({
    generatedAt: new Date().toISOString(),
    baseUrl: 'https://assets.shalr.asia/badges',
    colors: PRESET_COLORS,
    badges: manifest
  }, null, 2) + '\n';

  fs.writeFileSync(path.join(badgesDir, 'manifest.json'), manifestJson, 'utf8');
  fs.writeFileSync(path.join(distBadgesDir, 'manifest.json'), manifestJson, 'utf8');

  // 生成离线自包含的 HTML 预览台
  const templatePath = path.join(ROOT, 'preview', 'template.html');
  if (fs.existsSync(templatePath)) {
    const template = fs.readFileSync(templatePath, 'utf8');
    const inlineCore = buildInlineCoreBundle();
    const html = template.replace('/*__CAT_BADGES_CORE__*/', inlineCore);
    fs.writeFileSync(path.join(ROOT, 'preview', 'index.html'), html, 'utf8');
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    fs.writeFileSync(path.join(distBadgesDir, 'index.html'), html, 'utf8');
  }

  // 生成 Cloudflare Pages 缓存与安全响应头
  const headersContent = [
    '/badges/*.svg',
    '  Content-Type: image/svg+xml; charset=utf-8',
    '  Cache-Control: public, max-age=86400, s-maxage=604800',
    '  X-Content-Type-Options: nosniff',
    "  Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'",
    '  Access-Control-Allow-Origin: *',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, '_headers'), headersContent, 'utf8');

  console.log(`✓ 已生成 ${manifest.length} 枚静态 SVG 徽章（平均 ${Math.round(totalBytes / manifest.length)} B / 枚）`);
  console.log(`  - 静态目录：badges/ 与 dist/badges/`);
  console.log(`  - 预览台：  preview/index.html 与 dist/index.html`);
  console.log(`  - 响应头：  dist/_headers`);
}

function generateSingle(args) {
  const { svg, meta } = generateBadgeWithMeta({
    label: args.label ?? 'LICENSE',
    value: args.value ?? 'MIT',
    color: args.color ?? 'lavender',
    scale: args.scale ?? 1
  });

  if (meta.warnings.length > 0) {
    for (const w of meta.warnings) {
      console.error(`[warning] ${w}`);
    }
  }

  if (args.out) {
    const outPath = path.resolve(process.cwd(), args.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, svg + '\n', 'utf8');
    console.log(`✓ 已生成 ${outPath} (${meta.renderWidth}×${meta.renderHeight}px, ${Buffer.byteLength(svg, 'utf8')} B)`);
  } else {
    process.stdout.write(svg + '\n');
  }
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0] || 'build';

if (cmd === 'build') {
  buildAll();
} else if (cmd === 'generate' || cmd === 'gen') {
  generateSingle(args);
} else {
  console.error(`未知命令: ${cmd}`);
  console.error('用法: node src/cli.mjs [build | generate --label ... --value ... --color ... --scale ... --out ...]');
  process.exit(1);
}
