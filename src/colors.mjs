/**
 * 奇思妙想实验室 · 猫猫徽章色彩系统
 * 16 种低饱和度预设主色 + 统一配色算法（支持任意自定义 HEX）
 * 零外部依赖，兼容 Node.js / 浏览器 / Cloudflare Pages Functions
 */

export const PRESET_COLORS = Object.freeze([
  { id: 'lavender', name: 'Lavender', hex: '#967BB6' },
  { id: 'lilac',    name: 'Lilac',    hex: '#B39DDB' },
  { id: 'berry',    name: 'Berry',    hex: '#C77D9D' },
  { id: 'coral',    name: 'Coral',    hex: '#D99090' },
  { id: 'peach',    name: 'Peach',    hex: '#D99D78' },
  { id: 'amber',    name: 'Amber',    hex: '#C5A05C' },
  { id: 'cream',    name: 'Cream',    hex: '#C8B878' },
  { id: 'olive',    name: 'Olive',    hex: '#9BA66D' },
  { id: 'mint',     name: 'Mint',     hex: '#65AA91' },
  { id: 'forest',   name: 'Forest',   hex: '#548673' },
  { id: 'teal',     name: 'Teal',     hex: '#62A6AB' },
  { id: 'sky',      name: 'Sky',      hex: '#649FBC' },
  { id: 'mist',     name: 'Mist',     hex: '#8097B8' },
  { id: 'indigo',   name: 'Indigo',   hex: '#777FB5' },
  { id: 'latte',    name: 'Latte',    hex: '#AB9180' },
  { id: 'gray',     name: 'Gray',     hex: '#92939F' }
]);

export const PRESET_COLOR_MAP = Object.freeze(
  Object.fromEntries(PRESET_COLORS.map((c) => [c.id, c.hex]))
);

export const DEFAULT_COLOR = 'lavender';

const HEX_RE = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

export function normalizeHex(input) {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim();
  const m = HEX_RE.exec(trimmed);
  if (!m) return null;
  let hex = m[1];
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  return '#' + hex.toUpperCase();
}

export function resolveColorInput(input) {
  if (typeof input !== 'string' || !input.trim()) {
    return { valid: true, preset: DEFAULT_COLOR, hex: PRESET_COLOR_MAP[DEFAULT_COLOR] };
  }
  const key = input.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(PRESET_COLOR_MAP, key)) {
    return { valid: true, preset: key, hex: PRESET_COLOR_MAP[key] };
  }
  const hex = normalizeHex(input);
  if (hex) {
    const matched = PRESET_COLORS.find((c) => c.hex === hex);
    return { valid: true, preset: matched ? matched.id : null, hex };
  }
  return { valid: false, preset: DEFAULT_COLOR, hex: PRESET_COLOR_MAP[DEFAULT_COLOR] };
}

export function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function rgbToHex({ r, g, b }) {
  const h = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return ('#' + h(r) + h(g) + h(b)).toUpperCase();
}

export function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn: h = ((gn - bn) / d) % 6; break;
      case gn: h = (bn - rn) / d + 2; break;
      default: h = (rn - gn) / d + 4; break;
    }
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, l };
}

export function hslToRgb({ h, s, l }) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r1 = 0, g1 = 0, b1 = 0;
  if (h < 60)      { r1 = c; g1 = x; b1 = 0; }
  else if (h < 120){ r1 = x; g1 = c; b1 = 0; }
  else if (h < 180){ r1 = 0; g1 = c; b1 = x; }
  else if (h < 240){ r1 = 0; g1 = x; b1 = c; }
  else if (h < 300){ r1 = x; g1 = 0; b1 = c; }
  else             { r1 = c; g1 = 0; b1 = x; }
  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255)
  };
}

export function relativeLuminance({ r, g, b }) {
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(rgbA, rgbB) {
  const l1 = relativeLuminance(rgbA);
  const l2 = relativeLuminance(rgbB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function alphaComposite(fg, bg, alpha) {
  return {
    r: fg.r * alpha + bg.r * (1 - alpha),
    g: fg.g * alpha + bg.g * (1 - alpha),
    b: fg.b * alpha + bg.b * (1 - alpha)
  };
}

/**
 * 统一配色算法：根据单一主色生成全套协调配色
 * 对齐 Illustrator 原稿视觉比例（柔白身体、24% 低饱和波浪、深灰紫/同色系高可读文字）
 */
export function derivePalette(colorInput = DEFAULT_COLOR) {
  const resolved = resolveColorInput(colorInput);
  const rawRgb = hexToRgb(resolved.hex);
  const hsl = rgbToHsl(rawRgb);

  // 1. 主色（右耳、星星、描边）：极浅近白色时适度压暗以确保轮廓可见
  const accentHsl = hsl.l > 0.85
    ? { h: hsl.h, s: Math.min(hsl.s, 0.35), l: 0.76 }
    : hsl;
  const accentRgb = hsl.l > 0.85 ? hslToRgb(accentHsl) : rawRgb;
  const accent = rgbToHex(accentRgb);

  // 2. 身体背景色：极柔和的同色系微熏浅白（接近原稿 #F7F4F9），在浅/深背景均具良好对比
  const bodyHsl = {
    h: hsl.h,
    s: hsl.s < 0.05 ? hsl.s : clamp(hsl.s * 0.65, 0.14, 0.32),
    l: 0.968
  };
  const bodyRgb = hslToRgb(bodyHsl);
  const bodyBg = rgbToHex(bodyRgb);

  // 3. 底部波浪辅助色与透明度：原稿固定 0.24，过暗/过浅自定义色自动微调以防浑浊或隐形
  const waveHsl = {
    h: accentHsl.h,
    s: accentHsl.s,
    l: accentHsl.l < 0.26 ? 0.38 : accentHsl.l
  };
  const waveRgb = accentHsl.l < 0.26 ? hslToRgb(waveHsl) : accentRgb;
  const wave = rgbToHex(waveRgb);
  const waveOpacity = accentHsl.l > 0.74
    ? 0.28
    : accentHsl.l < 0.26
      ? 0.20
      : 0.24;

  // 计算波浪叠加在身体背景上的实际合成底色，用于 WCAG 可读性校验
  const waveOverBody = alphaComposite(waveRgb, bodyRgb, waveOpacity);

  // 4. 文字色与猫猫表情色（眼睛/嘴巴）：同色系低饱和深墨色，强制满足高可读对比度
  const textSat = hsl.s < 0.06 ? hsl.s : clamp(hsl.s * 0.58, 0.14, 0.24);
  let textL = 0.28;
  let textRgb = hslToRgb({ h: hsl.h, s: textSat, l: textL });

  while (
    textL > 0.12 &&
    (contrastRatio(textRgb, bodyRgb) < 7.0 || contrastRatio(textRgb, waveOverBody) < 6.2)
  ) {
    textL -= 0.02;
    textRgb = hslToRgb({ h: hsl.h, s: textSat, l: textL });
  }

  const faceRgb = hslToRgb({
    h: hsl.h,
    s: textSat * 0.9,
    l: clamp(textL + 0.02, 0.14, 0.31)
  });

  const text = rgbToHex(textRgb);
  const face = rgbToHex(faceRgb);

  return {
    input: resolved.hex,
    preset: resolved.preset,
    valid: resolved.valid,
    accent,
    bodyBg,
    wave,
    waveOpacity,
    text,
    face,
    contrastOnBody: Number(contrastRatio(textRgb, bodyRgb).toFixed(2)),
    contrastOnWave: Number(contrastRatio(textRgb, waveOverBody).toFixed(2))
  };
}
