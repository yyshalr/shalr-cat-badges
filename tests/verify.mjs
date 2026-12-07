/**
 * 奇思妙想实验室 · 猫猫徽章自动化测试套件
 * 校验：几何一致性、波浪防拉伸、16色+自定义HEX配色与WCAG对比度、
 * 边界文本（短/长/数字/中文/特殊字符）、安全防注入、Cloudflare Pages Function 模拟、静态产物完整性。
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateBadgeSvg, generateBadgeWithMeta, validateParams, VIEWBOX_HEIGHT } from '../src/badge.mjs';
import { PRESET_COLORS, derivePalette } from '../src/colors.mjs';
import { PRESET_BADGES } from '../src/presets.mjs';
import { onRequestGet } from '../functions/badges/badge.svg.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}`);
    throw err;
  }
}

console.log('运行猫猫徽章自动化验收测试...\n');

// 1. 色彩系统测试
await test('16 种预设主色齐全且全部通过统一配色算法与高对比度校验', () => {
  assert.equal(PRESET_COLORS.length, 16);
  for (const c of PRESET_COLORS) {
    const p = derivePalette(c.id);
    assert.equal(p.valid, true, `preset ${c.id} should be valid`);
    assert.equal(p.accent, c.hex.toUpperCase());
    assert.ok(p.contrastOnBody >= 7.0, `${c.id} contrastOnBody=${p.contrastOnBody} < 7.0`);
    assert.ok(p.contrastOnWave >= 6.2, `${c.id} contrastOnWave=${p.contrastOnWave} < 6.2`);
  }
});

await test('自定义 HEX（3位/6位/大小写/极端黑白亮黄）均生成高可读配色', () => {
  const cases = ['#f0a', '3b82f6', '#000000', '#FFFFFF', '#FFFF00', '#00FF00', '#1E293B'];
  for (const hex of cases) {
    const p = derivePalette(hex);
    assert.equal(p.valid, true, `custom hex ${hex} should be valid`);
    assert.match(p.accent, /^#[0-9A-F]{6}$/);
    assert.match(p.bodyBg, /^#[0-9A-F]{6}$/);
    assert.match(p.wave, /^#[0-9A-F]{6}$/);
    assert.match(p.text, /^#[0-9A-F]{6}$/);
    assert.ok(p.contrastOnBody >= 7.0, `custom ${hex} contrastOnBody=${p.contrastOnBody}`);
    assert.ok(p.contrastOnWave >= 6.2, `custom ${hex} contrastOnWave=${p.contrastOnWave}`);
  }
});

// 2. 几何与自适应宽度测试
await test('猫猫头部、耳朵、眼睛、嘴巴与星星坐标在任意宽度下严格固定不变', () => {
  const shortSvg = generateBadgeSvg({ label: 'ID', value: 'A', color: 'lavender' });
  const midSvg = generateBadgeSvg({ label: 'FRAMEWORK', value: 'React 19', color: 'sky' });
  const longSvg = generateBadgeSvg({ label: 'DATA FORMAT', value: 'JavaScript Object Notation', color: 'mint' });

  const fixedFragments = [
    'M134.688,36.337L157.982,3.338q7.764-7.764,13.588,7.765l15.529,27.176-13.588,21.352L134.688,36.337Z',
    '<ellipse cx="51.219" cy="77.101" rx="5.435" ry="8.347"',
    '<ellipse cx="93.924" cy="77.101" rx="5.435" ry="8.347"',
    'M62.866,92.63q9.706,7.765,19.412,0',
    'M121.1,84.866l3.882,9.705,9.706,3.883-9.706,3.882-3.882,9.706-3.882-9.706-9.706-3.882,9.706-3.883L121.1,84.866Z'
  ];

  for (const svg of [shortSvg, midSvg, longSvg]) {
    for (const frag of fixedFragments) {
      assert.ok(svg.includes(frag), `missing fixed geometry fragment: ${frag}`);
    }
  }
});

await test('短文本保持最小宽度不破坏构图，长文本仅向右扩展且高度统一', () => {
  const tiny = generateBadgeWithMeta({ label: 'A', value: '1', color: 'gray' });
  const mit = generateBadgeWithMeta({ label: 'LICENSE', value: 'MIT', color: 'lavender' });
  const react = generateBadgeWithMeta({ label: 'FRAMEWORK', value: 'React 19', color: 'sky' });
  const json = generateBadgeWithMeta({ label: 'DATA FORMAT', value: 'JavaScript Object Notation', color: 'sky' });

  assert.equal(tiny.meta.viewBoxHeight, VIEWBOX_HEIGHT);
  assert.equal(mit.meta.viewBoxHeight, VIEWBOX_HEIGHT);
  assert.equal(react.meta.viewBoxHeight, VIEWBOX_HEIGHT);
  assert.equal(json.meta.viewBoxHeight, VIEWBOX_HEIGHT);

  // 最小宽度下短文本不会缩得比原稿 MIT 更窄
  assert.ok(tiny.meta.viewBoxWidth >= 388, `tiny width=${tiny.meta.viewBoxWidth} should respect minimum width`);
  assert.ok(react.meta.viewBoxWidth > mit.meta.viewBoxWidth);
  assert.ok(json.meta.viewBoxWidth > react.meta.viewBoxWidth * 2);
});

await test('波浪使用 clipPath 裁剪且在宽徽章下采用固定波长延展（不横向拉伸）', () => {
  const shortSvg = generateBadgeSvg({ label: 'LICENSE', value: 'MIT', color: 'lavender' });
  const wideSvg = generateBadgeSvg({ label: 'DATA FORMAT', value: 'JavaScript Object Notation', color: 'sky' });

  assert.match(shortSvg, /<clipPath id="cb-[a-z0-9]+">/);
  assert.match(shortSvg, /clip-path="url\(#cb-[a-z0-9]+\)"/);

  // 首段原稿波浪曲线参数在短/长徽章中完全一致，证明未被拉伸
  const coreWave = 'L4.632,108.159q62.116,38.823,155.291,19.412c82.823,-20.706,232.552,-26.53,328.317,-17.471';
  assert.ok(shortSvg.includes(coreWave));
  assert.ok(wideSvg.includes(coreWave));
  assert.ok(wideSvg.includes('S712.24,123.5,808.24,114'), 'wide badge should append periodic smooth wave');
});

// 3. 边界文案与多语言测试
await test('支持数字、中文、版本符号、XML 特殊字符与单行文案', () => {
  const cases = [
    { label: 'VERSION', value: 'v2.4.1-rc.1', color: 'indigo' },
    { label: '奇思妙想实验室', value: '猫猫徽章 100%', color: 'berry' },
    { label: 'C++ & Rust', value: '<A & B> "ok" \'1\'', color: 'teal' },
    { label: '', value: 'Only Value', color: 'mint' },
    { label: 'ONLY LABEL', value: '', color: 'coral' },
    { label: '', value: '', color: 'lavender' }
  ];
  for (const c of cases) {
    const svg = generateBadgeSvg(c);
    assert.ok(svg.startsWith('<svg ') && svg.endsWith('</svg>'));
    assert.ok(!svg.includes('<A & B>'), 'raw XML chars must be escaped');
  }
  const specialSvg = generateBadgeSvg({ label: 'A&B', value: '<script>"x"\'y\'', color: 'sky' });
  assert.ok(specialSvg.includes('&lt;script&gt;&quot;x&quot;&#39;y&#39;'));
  assert.ok(specialSvg.includes('A&amp;B'));
});

// 4. 安全防注入与参数校验测试
await test('严格阻断脚本注入、事件属性注入、非法颜色与异常缩放', () => {
  const malicious = generateBadgeWithMeta({
    label: '"><script>alert(1)</script><text x="0',
    value: 'x" onload="alert(2)" /><image href="http://evil.com/x.png"/>',
    color: '#fff" onclick="alert(3)',
    scale: '999'
  });

  assert.equal(malicious.meta.palette.valid, false);
  assert.equal(malicious.meta.scale, 4);
  assert.ok(malicious.meta.warnings.length >= 2);

  // 仅检查所有真实 SVG 标签（剥离纯文本节点）以确保无任何标签或事件属性注入
  const tagsOnly = malicious.svg.match(/<[^>]+>/g) || [];
  assert.ok(tagsOnly.length > 0);
  for (const tag of tagsOnly) {
    assert.ok(!/^<\s*script\b/i.test(tag), `unexpected script tag: ${tag}`);
    assert.ok(!/^<\s*image\b/i.test(tag), `unexpected image tag: ${tag}`);
    assert.ok(!/^<\s*foreignObject\b/i.test(tag), `unexpected foreignObject tag: ${tag}`);
    // 剔除合法属性值内部已被转义的 &quot; 后，检查是否存在真实 on*= 事件属性
    const strippedAttrVals = tag.replace(/="[^"]*"/g, '=""');
    assert.ok(!/\son\w+\s*=/i.test(strippedAttrVals), `unexpected event handler attr in ${tag}`);
  }
  assert.ok(!/<script\b/i.test(malicious.svg));
  assert.ok(!/<image\b/i.test(malicious.svg));
  assert.ok(!/<foreignObject\b/i.test(malicious.svg));
  assert.ok(!/javascript:/i.test(malicious.svg));
  assert.ok(malicious.svg.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(malicious.svg.includes('onload=&quot;alert(2)&quot;'));

  // 超长输入自动截断
  const overlong = validateParams({
    label: 'L'.repeat(120),
    value: 'V'.repeat(200),
    scale: -5
  });
  assert.equal(overlong.label.length, 48);
  assert.equal(overlong.value.length, 80);
  assert.equal(overlong.scale, 1);
});

// 5. 等比例缩放测试
await test('scale 参数按比例精确缩放 width 与 height', () => {
  const s1 = generateBadgeWithMeta({ label: 'LICENSE', value: 'MIT', color: 'lavender', scale: 1 });
  const s2 = generateBadgeWithMeta({ label: 'LICENSE', value: 'MIT', color: 'lavender', scale: 2 });
  const sHalf = generateBadgeWithMeta({ label: 'LICENSE', value: 'MIT', color: 'lavender', scale: 0.5 });

  assert.equal(s2.meta.renderHeight, s1.meta.renderHeight * 2);
  assert.equal(sHalf.meta.renderHeight, s1.meta.renderHeight * 0.5);
  assert.ok(Math.abs(s2.meta.renderWidth - s1.meta.renderWidth * 2) <= 0.2);
});

// 6. Cloudflare Pages Function 动态接口测试
await test('Cloudflare Pages Function 正确响应 URL 参数与安全响应头', async () => {
  const req = new Request(
    'https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky&scale=1.2'
  );
  const res = onRequestGet({ request: req });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'image/svg+xml; charset=utf-8');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(res.headers.get('content-security-policy').includes("default-src 'none'"));

  const body = await res.text();
  assert.ok(body.includes('>FRAMEWORK<'));
  assert.ok(body.includes('>React 19<'));
  assert.ok(body.includes('#649FBC'));
  assert.ok(body.includes('height="57.6"'));
});

// 7. 静态产物与预览台完整性测试
await test('所有预设静态 SVG 与预览台完整存在且体积轻量', () => {
  assert.ok(PRESET_BADGES.length >= 28);
  const hasDist = fs.existsSync(path.join(ROOT, 'dist'));

  for (const preset of PRESET_BADGES) {
    const file1 = path.join(ROOT, 'badges', `${preset.slug}.svg`);
    assert.ok(fs.existsSync(file1), `missing ${file1}`);
    const content = fs.readFileSync(file1, 'utf8');
    assert.ok(Buffer.byteLength(content, 'utf8') < 4096, `${preset.slug}.svg should be lightweight (<4KB)`);
    assert.ok(!/<script|<image|@import|https?:\/\/fonts/i.test(content));

    if (hasDist) {
      const file2 = path.join(ROOT, 'dist', 'badges', `${preset.slug}.svg`);
      assert.ok(fs.existsSync(file2), `missing ${file2}`);
      assert.equal(content, fs.readFileSync(file2, 'utf8'));
    }
  }

  const previewHtml = fs.readFileSync(path.join(ROOT, 'preview', 'index.html'), 'utf8');
  assert.ok(!previewHtml.includes('/*__CAT_BADGES_CORE__*/'), 'preview bundle placeholder should be replaced');
  assert.ok(previewHtml.includes('window.CatBadges'));

  if (hasDist) {
    assert.ok(fs.existsSync(path.join(ROOT, 'dist', 'index.html')));
    assert.ok(fs.existsSync(path.join(ROOT, 'dist', '_headers')));
  }
});

console.log(`\n全部 ${passed} 项自动化测试通过！`);
