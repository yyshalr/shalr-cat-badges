/**
 * Cloudflare Pages Function — 动态猫猫徽章接口
 * 路由：https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky&scale=1
 * 纯 Web Standard API，无外部依赖，与静态生成器共用同一核心逻辑。
 */

import { generateBadgeSvg } from '../../src/badge.mjs';

export function onRequestGet(context) {
  const url = new URL(context.request.url);
  const label = url.searchParams.get('label') ?? '';
  const value = url.searchParams.get('value') ?? '';
  const color = url.searchParams.get('color') ?? 'lavender';
  const scale = url.searchParams.get('scale') ?? '1';

  const svg = generateBadgeSvg({ label, value, color, scale });

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'",
      'Access-Control-Allow-Origin': '*'
    }
  });
}
