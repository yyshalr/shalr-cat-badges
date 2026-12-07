/**
 * 精准无依赖文本宽度估算器
 * ASCII 32..126 宽度表直接采样自 macOS CoreText Helvetica 与 Helvetica-Bold（100pt 基准），
 * 覆盖拉丁字母、数字、常见符号、全角/CJK 字符及跨平台字体裕量，确保自适应宽度精准不裁切。
 */

// Helvetica Regular (ASCII 32..126, units per 100em)
const HELVETICA_REGULAR = [
  28, 28, 35, 56, 56, 89, 67, 19, 33, 33, 39, 58, 28, 33, 28, 28,
  56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 28, 28, 58, 58, 58, 56,
  102, 67, 67, 72, 72, 67, 61, 78, 72, 28, 50, 67, 56, 83, 72, 78,
  67, 78, 72, 67, 61, 72, 67, 94, 67, 67, 61, 28, 28, 28, 47, 56,
  33, 56, 56, 50, 56, 56, 28, 56, 56, 22, 22, 50, 22, 83, 56, 56,
  56, 56, 33, 50, 28, 56, 50, 72, 50, 50, 50, 33, 26, 33, 58
];

// Helvetica Bold (ASCII 32..126, units per 100em)
const HELVETICA_BOLD = [
  28, 33, 47, 56, 56, 89, 72, 24, 33, 33, 39, 58, 28, 33, 28, 28,
  56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 33, 33, 58, 58, 58, 61,
  98, 72, 72, 72, 72, 67, 61, 78, 72, 28, 56, 72, 61, 83, 72, 78,
  67, 78, 72, 67, 61, 72, 67, 94, 67, 67, 61, 33, 28, 33, 58, 56,
  33, 56, 61, 56, 61, 56, 33, 61, 61, 28, 28, 56, 28, 89, 61, 61,
  61, 61, 39, 56, 33, 61, 56, 78, 56, 56, 50, 39, 28, 39, 58
];

// 常见高影响字偶微调（与 Helvetica 光学字距一致）
const KERN_PAIRS = {
  AV: -7, VA: -7, AW: -4, WA: -4, AT: -6, TA: -6,
  LT: -6, LV: -5, LW: -4, LY: -6,
  To: -5, Tr: -4, Te: -4, Ta: -5, Ty: -5,
  Yo: -5, Ya: -5, Ye: -5,
  We: -3, Wo: -3, Wa: -4,
  FA: -5, PA: -5,
  '1.': -2, '.1': -2
};

function isWideCodePoint(cp) {
  return (
    (cp >= 0x1100 && cp <= 0x115F) ||
    (cp >= 0x2E80 && cp <= 0x303E) ||
    (cp >= 0x3040 && cp <= 0xA4CF) ||
    (cp >= 0xAC00 && cp <= 0xD7A3) ||
    (cp >= 0xF900 && cp <= 0xFAFF) ||
    (cp >= 0xFE10 && cp <= 0xFE6F) ||
    (cp >= 0xFF00 && cp <= 0xFF60) ||
    (cp >= 0xFFE0 && cp <= 0xFFE6) ||
    (cp >= 0x1F300 && cp <= 0x1FAFF) ||
    (cp >= 0x20000 && cp <= 0x2FA1F)
  );
}

/**
 * 估算给定字符串在指定字号与字重下的水平像素宽度（单位：SVG viewBox 单位）
 * @param {string} text
 * @param {number} fontSize
 * @param {'regular' | 'bold'} weight
 */
export function measureTextWidth(text, fontSize, weight = 'regular') {
  if (!text) return 0;
  const table = weight === 'bold' ? HELVETICA_BOLD : HELVETICA_REGULAR;
  const chars = Array.from(text);
  let totalUnits = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cp = ch.codePointAt(0);

    if (cp >= 32 && cp <= 126) {
      totalUnits += table[cp - 32];
    } else if (isWideCodePoint(cp)) {
      // 全角汉字 / 日韩假名 / 表情符号（约 1.02em，为不同系统 CJK 字体留出微小裕量）
      totalUnits += 102;
    } else if (cp === 0x200B || cp === 0xFE0F || cp === 0x200D) {
      // 零宽连接/变体选择符
      totalUnits += 0;
    } else if (cp >= 0x00A0 && cp <= 0x024F) {
      // Latin-1 / Latin Extended（如 é, ü, ñ, ©, ·）
      totalUnits += weight === 'bold' ? 60 : 56;
    } else {
      // 其他符号保守按 0.66em 估算
      totalUnits += 66;
    }

    if (i > 0) {
      const pair = chars[i - 1] + ch;
      if (Object.prototype.hasOwnProperty.call(KERN_PAIRS, pair)) {
        totalUnits += KERN_PAIRS[pair];
      }
    }
  }

  // 跨平台微裕量（2%）：照顾 Windows Arial / Linux Liberation Sans 的轻微字宽差异
  return (totalUnits / 100) * fontSize * 1.02;
}
