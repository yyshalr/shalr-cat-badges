/**
 * 奇思妙想实验室 · 猫猫徽章 SVG 核心生成器
 * 所有几何路径严格提取自 Illustrator 原稿（小t徽章.ai），
 * 零外部字体/图片/客户端脚本依赖，使用 SVG clipPath 裁剪连续波浪路径。
 */

import { DEFAULT_COLOR, derivePalette } from './colors.mjs';
import { measureTextWidth } from './measure.mjs';

export const VIEWBOX_HEIGHT = 151.614;
export const DEFAULT_RENDER_HEIGHT = 48; // scale=1 时的默认显示高度（px），适配 GitHub README

export const MAX_LABEL_LENGTH = 48;
export const MAX_VALUE_LENGTH = 80;
export const MIN_SCALE = 0.25;
export const MAX_SCALE = 4;

// 来自 小t徽章.ai 原稿的固定几何常量
const RIGHT_EAR_BASE_X = 187.099;
const RIGHT_CAP_WIDTH = 62.148;       // 右侧圆润封口从顶部终点到最右轮廓点的水平增量
const HALF_STROKE = 0.75;             // stroke-width="1.5" 的半描边宽度
const MIN_TOP_STRETCH = 138.238;      // 原稿最短徽章（MIT）的顶部平直段长度，对应总宽 388.24

// 原稿文字参数与安全留白
const LABEL_FONT_SIZE = 31.15;
const VALUE_FONT_SIZE = 66.59;
const LABEL_Y = 77.1;                 // 与猫猫眼睛中心 cy=77.101 对齐（原稿视觉基线）
const VALUE_Y = 134.8;                // 原稿大号主文字基线
const SINGLE_LABEL_Y = 104;           // 仅填 label 时的居中基线（右胶囊垂直中线 y≈94.6）
const SINGLE_VALUE_Y = 115;           // 仅填 value 时的居中基线（右胶囊垂直中线 y≈94.6）

const LABEL_MIN_LEFT = 194;           // 避开右侧紫色耳朵内缘（x<=187）
const VALUE_MIN_LEFT = 168;           // 避开星星右尖（x=134.69）并保留原稿留白（React 19 实测 x=166.5）
const LABEL_RIGHT_PAD = 54;           // label 靠顶部圆角内收处的右侧安全留白
const VALUE_RIGHT_PAD = 46;           // value 靠中下部圆弧的右侧安全留白（原稿 React 19 / JSON 实测 44-47）

// 跨平台系统无衬线字体栈（优先匹配原稿 Helvetica，兼顾 Windows Arial 与中日韩系统黑体）
const FONT_FAMILY = "Helvetica, 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";

// 原稿固定装饰元素路径（严禁缩放变形）
const RIGHT_EAR_PATH = 'M134.688,36.337L157.982,3.338q7.764-7.764,13.588,7.765l15.529,27.176-13.588,21.352L134.688,36.337Z';
const STAR_PATH = 'M121.1,84.866l3.882,9.705,9.706,3.883-9.706,3.882-3.882,9.706-3.882-9.706-9.706-3.882,9.706-3.883L121.1,84.866Z';
const MOUTH_PATH = 'M62.866,92.63q9.706,7.765,19.412,0';

function round3(n) {
  return Number(n.toFixed(3));
}

function round1(n) {
  return Number(n.toFixed(1));
}

export function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeText(raw, maxLen) {
  if (raw === null || raw === undefined) return '';
  // 移除不可见控制字符并规范空白
  const cleaned = String(raw)
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim();
  const chars = Array.from(cleaned);
  return chars.length > maxLen ? chars.slice(0, maxLen).join('') : cleaned;
}

export function normalizeScale(input) {
  if (input === undefined || input === null || input === '') return 1;
  const num = Number(input);
  if (!Number.isFinite(num) || num <= 0) return 1;
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, num));
}

/**
 * 校验并规范化生成参数
 */
export function validateParams(params = {}) {
  const errors = [];
  const rawLabel = params.label ?? '';
  const rawValue = params.value ?? '';

  const label = sanitizeText(rawLabel, MAX_LABEL_LENGTH);
  const value = sanitizeText(rawValue, MAX_VALUE_LENGTH);

  if (Array.from(String(rawLabel).trim()).length > MAX_LABEL_LENGTH) {
    errors.push(`label 超过最大长度 ${MAX_LABEL_LENGTH}，已自动截断`);
  }
  if (Array.from(String(rawValue).trim()).length > MAX_VALUE_LENGTH) {
    errors.push(`value 超过最大长度 ${MAX_VALUE_LENGTH}，已自动截断`);
  }

  const palette = derivePalette(params.color ?? DEFAULT_COLOR);
  if (params.color && !palette.valid) {
    errors.push(`无效的颜色值 "${String(params.color).slice(0, 24)}"，已回退默认配色 ${DEFAULT_COLOR}`);
  }

  const rawScale = params.scale;
  const scale = normalizeScale(rawScale);
  if (rawScale !== undefined && rawScale !== null && rawScale !== '') {
    const n = Number(rawScale);
    if (!Number.isFinite(n) || n < MIN_SCALE || n > MAX_SCALE) {
      errors.push(`scale 超出允许范围 [${MIN_SCALE}, ${MAX_SCALE}]，已规范为 ${scale}`);
    }
  }

  // 若两者皆空，回退到默认演示文案避免生成空白徽章
  const finalLabel = (!label && !value) ? 'BADGE' : label;
  const finalValue = (!label && !value) ? 'Cat' : value;

  return {
    label: finalLabel,
    value: finalValue,
    palette,
    scale,
    warnings: errors
  };
}

/**
 * 构造外轮廓路径：猫猫头部、双耳与右侧圆润封口保持严格固定比例，仅延展顶部与底部平直段
 */
function buildBodyPath(topStretch) {
  const s = round3(topStretch);
  return (
    'M.75,86.807' +
    'q0-31.058,19.411-44.646' +
    'L33.749,7.22' +
    'q3.882-9.705,13.588,1.942' +
    'l27.176,29.117' +
    'q31.058-7.765,60.175-1.942' +
    'L157.982,3.338' +
    'q7.764-7.764,13.588,7.765' +
    'l15.529,27.176' +
    `h${s}` +
    'q58.234,0,62.116,50.469' +
    'q1.941,54.352-54.352,62.116' +
    'H64.807' +
    'Q.75,150.864,.75,86.807Z'
  );
}

/**
 * 构造足够长的连续底部波浪路径（不拉伸，配合 clipPath 裁剪）：
 * 前 488 单位完全复刻 Illustrator 原稿在猫脸与主文字区的起伏形态，
 * 超宽徽章按固定波长（每半波 320 单位）C1 连续延展柔和起伏。
 */
function buildWavePath(viewBoxWidth) {
  const targetX = Math.ceil(viewBoxWidth) + 24;
  const parts = [
    // 向左略微延展至 x=-8，确保 clipPath 裁剪左下圆弧时无缝贴合
    'M-8,100.3',
    'L4.632,108.159',
    // 原稿猫猫下巴处的柔滑下沉谷段
    'q62.116,38.823,155.291,19.412',
    // 原稿文字区首段自然微拱（到达 x=488.24, y=110.1）
    'c82.823,-20.706,232.552,-26.53,328.317,-17.471'
  ];

  let curX = 488.24;
  let isTrough = true;
  const halfWave = 320;

  while (curX < targetX) {
    const nextX = round3(curX + halfWave);
    const ctrlX = round3(curX + 224);
    if (isTrough) {
      parts.push(`S${ctrlX},123.5,${nextX},114`);
    } else {
      parts.push(`S${ctrlX},101,${nextX},110.1`);
    }
    curX = nextX;
    isTrough = !isTrough;
  }

  parts.push(`V162H-8Z`);
  return parts.join('');
}

/**
 * 生成短确定性 clipPath ID，避免多枚内联 SVG 同页渲染时 ID 冲突
 */
function makeClipId(seed) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return 'cb-' + (hash >>> 0).toString(36).slice(0, 6);
}

/**
 * 计算徽章动态布局参数
 */
export function computeLayout(label, value) {
  const labelW = measureTextWidth(label, LABEL_FONT_SIZE, 'regular');
  const valueW = measureTextWidth(value, VALUE_FONT_SIZE, 'bold');

  const minTotalWidth = RIGHT_EAR_BASE_X + MIN_TOP_STRETCH + RIGHT_CAP_WIDTH + HALF_STROKE;

  // 确保 label 避开右侧耳朵，value 避开星星装饰
  const minCenterForLabel = label ? LABEL_MIN_LEFT + labelW / 2 : 0;
  const minCenterForValue = value ? VALUE_MIN_LEFT + valueW / 2 : 0;

  // 最短徽章下的默认视觉中心（对齐原稿 MIT 约 x=270）
  const defaultCenter = (LABEL_MIN_LEFT + (minTotalWidth - VALUE_RIGHT_PAD)) / 2;
  const textCenterX = Math.max(defaultCenter, minCenterForLabel, minCenterForValue);

  const neededWidthForLabel = label ? textCenterX + labelW / 2 + LABEL_RIGHT_PAD : 0;
  const neededWidthForValue = value ? textCenterX + valueW / 2 + VALUE_RIGHT_PAD : 0;

  const viewBoxWidth = Math.max(minTotalWidth, neededWidthForLabel, neededWidthForValue);
  const topStretch = viewBoxWidth - RIGHT_EAR_BASE_X - RIGHT_CAP_WIDTH - HALF_STROKE;

  // 若实际总宽达到最小宽度（短文本），在可用视觉区间内微调水平居中
  const finalCenterX = viewBoxWidth === minTotalWidth
    ? Math.max(minCenterForLabel, minCenterForValue, defaultCenter)
    : textCenterX;

  return {
    viewBoxWidth: round3(viewBoxWidth),
    viewBoxHeight: VIEWBOX_HEIGHT,
    topStretch: round3(topStretch),
    textCenterX: round3(finalCenterX),
    labelWidth: round3(labelW),
    valueWidth: round3(valueW)
  };
}

/**
 * 生成纯 SVG 字符串（含元数据返回版本 generateBadgeWithMeta）
 */
export function generateBadgeWithMeta(params = {}) {
  const { label, value, palette, scale, warnings } = validateParams(params);
  const layout = computeLayout(label, value);

  const renderHeight = round1(DEFAULT_RENDER_HEIGHT * scale);
  const renderWidth = round1((layout.viewBoxWidth / VIEWBOX_HEIGHT) * DEFAULT_RENDER_HEIGHT * scale);

  const bodyPath = buildBodyPath(layout.topStretch);
  const wavePath = buildWavePath(layout.viewBoxWidth);
  const clipId = makeClipId(`${label}|${value}|${palette.accent}|${layout.viewBoxWidth}`);

  const ariaLabel = escapeXml(label && value ? `${label}: ${value}` : (label || value));
  const escapedLabel = escapeXml(label);
  const escapedValue = escapeXml(value);

  const textElements = [];
  if (label && value) {
    textElements.push(
      `  <text x="${layout.textCenterX}" y="${LABEL_Y}" text-anchor="middle" fill="${palette.text}" font-family="${FONT_FAMILY}" font-size="${LABEL_FONT_SIZE}" font-weight="400">${escapedLabel}</text>`,
      `  <text x="${layout.textCenterX}" y="${VALUE_Y}" text-anchor="middle" fill="${palette.text}" font-family="${FONT_FAMILY}" font-size="${VALUE_FONT_SIZE}" font-weight="700">${escapedValue}</text>`
    );
  } else if (label) {
    textElements.push(
      `  <text x="${layout.textCenterX}" y="${SINGLE_LABEL_Y}" text-anchor="middle" fill="${palette.text}" font-family="${FONT_FAMILY}" font-size="${LABEL_FONT_SIZE}" font-weight="400">${escapedLabel}</text>`
    );
  } else if (value) {
    textElements.push(
      `  <text x="${layout.textCenterX}" y="${SINGLE_VALUE_Y}" text-anchor="middle" fill="${palette.text}" font-family="${FONT_FAMILY}" font-size="${VALUE_FONT_SIZE}" font-weight="700">${escapedValue}</text>`
    );
  }

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${renderWidth}" height="${renderHeight}" viewBox="0 0 ${layout.viewBoxWidth} ${layout.viewBoxHeight}" role="img" aria-label="${ariaLabel}">`,
    `  <title>${ariaLabel}</title>`,
    `  <defs>`,
    `    <clipPath id="${clipId}">`,
    `      <path d="${bodyPath}"/>`,
    `    </clipPath>`,
    `  </defs>`,
    `  <path d="${bodyPath}" fill="${palette.bodyBg}"/>`,
    `  <path d="${wavePath}" fill="${palette.wave}" fill-opacity="${palette.waveOpacity}" clip-path="url(#${clipId})"/>`,
    `  <path d="${bodyPath}" fill="none" stroke="${palette.accent}" stroke-width="1.5"/>`,
    `  <path d="${RIGHT_EAR_PATH}" fill="${palette.accent}"/>`,
    `  <ellipse cx="51.219" cy="77.101" rx="5.435" ry="8.347" fill="${palette.face}"/>`,
    `  <ellipse cx="93.924" cy="77.101" rx="5.435" ry="8.347" fill="${palette.face}"/>`,
    `  <path d="${MOUTH_PATH}" fill="none" stroke="${palette.face}" stroke-linecap="round" stroke-width="1.6"/>`,
    `  <path d="${STAR_PATH}" fill="${palette.accent}"/>`,
    ...textElements,
    `</svg>`
  ].join('\n');

  return {
    svg,
    meta: {
      label,
      value,
      scale,
      renderWidth,
      renderHeight,
      viewBoxWidth: layout.viewBoxWidth,
      viewBoxHeight: layout.viewBoxHeight,
      palette,
      warnings
    }
  };
}

export function generateBadgeSvg(params = {}) {
  return generateBadgeWithMeta(params).svg;
}
