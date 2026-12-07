<div align="center">

# 奇思妙想实验室 · Cat Badges

**可参数化、自适应宽度的纯 SVG 猫猫徽章生成器**

专为开源项目 GitHub README 设计的轻量矢量徽章系统——忠实还原手绘猫猫轮廓、提供 16 种低饱和柔彩配色与自定义 HEX，零外部依赖，原生支持静态托管与 Cloudflare Pages 动态生成。

<p>
  <a href="./LICENSE"><img src="https://assets.shalr.asia/badges/mit.svg" alt="License: MIT" height="44"></a>
  <img src="https://assets.shalr.asia/badges/stable.svg" alt="Status: Stable" height="44">
  <img src="https://assets.shalr.asia/badges/javascript.svg" alt="Language: JavaScript" height="44">
  <img src="https://assets.shalr.asia/badges/version-1.0.0.svg" alt="Version: v1.0.0" height="44">
</p>

<p>
  简体中文 · <a href="./README.en.md">English</a>
</p>

<p>
  <a href="#快速使用">快速使用</a> ·
  <a href="#预设徽章画廊">预设画廊</a> ·
  <a href="#16-种低饱和预设色板">预设色板</a> ·
  <a href="#本地使用与预览台">预览台与 CLI</a> ·
  <a href="#部署到-cloudflare-pages">Cloudflare Pages 部署</a> ·
  <a href="#兼容性与已知限制">兼容性与限制</a>
</p>

<p>
  在线预览生成器：<a href="https://assets.shalr.asia">https://assets.shalr.asia</a>
</p>

</div>

---

## 核心特性

- **原稿级矢量还原**：猫猫头部、双耳、双眼、微笑与四芒星装饰直接提取自设计原稿，在任意文本宽度下保持固定比例不变形。
- **自适应宽度与防拉伸波浪**：依据文案估算字宽向右自然延展右侧胶囊区；底部波浪采用连续定波长曲线并配合 SVG `<clipPath>` 裁剪，杜绝横向拉伸失真。
- **统一低饱和色彩引擎**：内置 16 种低饱和度预设主色并支持任意 3/6 位自定义 HEX，统一算法按对比度目标（底色 `>= 7.0:1`、波浪区 `>= 6.2:1`，已覆盖全部 16 预设色与 7 组极端自定义色测试）派生协调配色，在 GitHub 浅色与深色模式下均清晰易读。
- **轻量、零依赖且安全**：输出纯矢量 SVG（单枚约 `2.3 KB`），无位图、无外部字体或图片、无客户端 JS；自动剔除控制字符、截断超长文本并全量转义 XML 特殊字符。
- **静态 + 动态同源驱动**：同一套零依赖 ES Module 核心同时支持静态批量导出、离线 HTML 预览台与 Cloudflare Pages Functions 动态接口。

---

## 快速使用

### 1. 静态预设引用（推荐）

内置 29 枚常用徽章，可直接通过静态链接引用：

```markdown
![MIT](https://assets.shalr.asia/badges/mit.svg)
![Stable](https://assets.shalr.asia/badges/stable.svg)
![React](https://assets.shalr.asia/badges/react.svg)
```

### 2. 动态参数引用

需要自定义文案、版本号或配色时，直接调用动态接口（`GET /badges/badge.svg`）：

```markdown
![React 19](https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky)
![Version](https://assets.shalr.asia/badges/badge.svg?label=VERSION&value=v2.0.0&color=lavender)
![Custom](https://assets.shalr.asia/badges/badge.svg?label=SHALR&value=%E7%8C%AB%E7%8C%AB&color=FF6B9D)
```

### 参数说明

| 参数 | 类型 | 默认与回退行为 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | 默认空；与 `value` 同时为空时动态接口回退 `BADGE`（CLI 回退 `LICENSE`） | 上方副标题，最多 48 个字符，超出自动截断并 XML 转义 |
| `value` | `string` | 默认空；与 `label` 同时为空时动态接口回退 `Cat`（CLI 回退 `MIT`） | 下方主要内容，最多 80 个字符；仅填单行时自动垂直居中 |
| `color` | `string` | 默认 `lavender`，无效值自动回退 `lavender` | 16 种预设色名（不区分大小写）或 3/6 位 HEX（URL 中建议省略 `#` 或写 `%23`） |
| `scale` | `number` | 默认 `1`（高度 `48px`），非正数或非法值回退 `1` | 等比例缩放倍率，有效范围 `0.25` ～ `4`（对应高度 `12px` ～ `192px`） |

---

## 预设徽章画廊

全部 **29 枚** 静态预设存放于 [`badges/`](./badges/)，均由核心生成器统一生成：

**LICENSE**

<p>
  <img src="./badges/mit.svg" alt="MIT" height="40">
  <img src="./badges/apache-2.0.svg" alt="Apache 2.0" height="40">
  <img src="./badges/gpl-3.0.svg" alt="GPL 3.0" height="40">
  <img src="./badges/bsd.svg" alt="BSD" height="40">
  <img src="./badges/agpl.svg" alt="AGPL" height="40">
</p>

**STATUS**

<p>
  <img src="./badges/stable.svg" alt="Stable" height="40">
  <img src="./badges/beta.svg" alt="Beta" height="40">
  <img src="./badges/alpha.svg" alt="Alpha" height="40">
  <img src="./badges/preview.svg" alt="Preview" height="40">
  <img src="./badges/archived.svg" alt="Archived" height="40">
  <img src="./badges/wip.svg" alt="WIP" height="40">
</p>

**LANGUAGE**

<p>
  <img src="./badges/javascript.svg" alt="JavaScript" height="40">
  <img src="./badges/typescript.svg" alt="TypeScript" height="40">
  <img src="./badges/python.svg" alt="Python" height="40">
  <img src="./badges/swift.svg" alt="Swift" height="40">
  <img src="./badges/c.svg" alt="C" height="40">
  <img src="./badges/cpp.svg" alt="C++" height="40">
  <img src="./badges/rust.svg" alt="Rust" height="40">
  <img src="./badges/go.svg" alt="Go" height="40">
</p>

**FRAMEWORK**

<p>
  <img src="./badges/react.svg" alt="React" height="40">
  <img src="./badges/vue.svg" alt="Vue" height="40">
  <img src="./badges/swiftui.svg" alt="SwiftUI" height="40">
  <img src="./badges/nextjs.svg" alt="Next.js" height="40">
</p>

**PLATFORM & VERSION**

<p>
  <img src="./badges/macos.svg" alt="macOS" height="40">
  <img src="./badges/windows.svg" alt="Windows" height="40">
  <img src="./badges/linux.svg" alt="Linux" height="40">
  <img src="./badges/android.svg" alt="Android" height="40">
  <img src="./badges/ios.svg" alt="iOS" height="40">
  <img src="./badges/version-1.0.0.svg" alt="v1.0.0" height="40">
</p>

<details>
<summary>查看全部 29 枚静态预设文件名</summary>

| 类别 | 文件名（`https://assets.shalr.asia/badges/<file>`） |
| --- | --- |
| **LICENSE** | `mit.svg` · `apache-2.0.svg` · `gpl-3.0.svg` · `bsd.svg` · `agpl.svg` |
| **STATUS** | `stable.svg` · `beta.svg` · `alpha.svg` · `preview.svg` · `archived.svg` · `wip.svg` |
| **LANGUAGE** | `javascript.svg` · `typescript.svg` · `python.svg` · `swift.svg` · `c.svg` · `cpp.svg` · `rust.svg` · `go.svg` |
| **FRAMEWORK** | `react.svg` · `vue.svg` · `swiftui.svg` · `nextjs.svg` |
| **PLATFORM** | `macos.svg` · `windows.svg` · `linux.svg` · `android.svg` · `ios.svg` |
| **VERSION** | `version-1.0.0.svg` |

</details>

---

## 16 种低饱和预设色板

| 颜色名 | 参数值 | 主色 HEX | 颜色名 | 参数值 | 主色 HEX |
| --- | --- | --- | --- | --- | --- |
| Lavender | `lavender` | `#967BB6` | Mint | `mint` | `#65AA91` |
| Lilac | `lilac` | `#B39DDB` | Forest | `forest` | `#548673` |
| Berry | `berry` | `#C77D9D` | Teal | `teal` | `#62A6AB` |
| Coral | `coral` | `#D99090` | Sky | `sky` | `#649FBC` |
| Peach | `peach` | `#D99D78` | Mist | `mist` | `#8097B8` |
| Amber | `amber` | `#C5A05C` | Indigo | `indigo` | `#777FB5` |
| Cream | `cream` | `#C8B878` | Latte | `latte` | `#AB9180` |
| Olive | `olive` | `#9BA66D` | Gray | `gray` | `#92939F` |

---

## 本地使用与预览台

### 在线与离线可视化预览台

直接访问 [https://assets.shalr.asia](https://assets.shalr.asia)，或本地双击打开 [`preview/index.html`](./preview/index.html)（完全离线运行）：

- 实时编辑 `label`、`value` 与缩放比例，即时预览自适应宽度与多徽章并排效果。
- 切换 16 种预设主色或通过取色器输入自定义 HEX，实时查看派生色值与对比度。
- 支持 GitHub 浅色、GitHub 深色与透明棋盘背景切换，一键复制 Markdown / HTML / SVG 源码或导出 `.svg` 文件。

### 命令行与 JavaScript API

环境要求：**Node.js >= 18.0.0**（零第三方依赖，无需 `npm install`）。

```bash
# 重新生成 29 枚静态预设、更新离线预览台并构建 dist/ 与响应头
npm run build

# 生成单枚自定义徽章（默认输出到标准输出，加 --out 可保存为文件）
npm run badge -- --label VERSION --value "v1.2.0" --color sky --scale 1 --out v1.2.0.svg

# 运行全部自动化单元与安全测试
npm test
```

```js
import { generateBadgeSvg } from './src/badge.mjs';

const svg = generateBadgeSvg({
  label: 'FRAMEWORK',
  value: 'React 19',
  color: 'sky',
  scale: 1
});
```

---

## 部署到 Cloudflare Pages

仓库已原生适配 **Cloudflare Pages**，无需额外后端即可同时提供静态预设徽章、在线预览台与动态接口：

| 配置项 | 填写值 | 说明 |
| --- | --- | --- |
| **Production branch** | `main` | 生产分支 |
| **Build command** | `npm run build` | 自动生成 `dist/` 与 `dist/_headers` |
| **Build output directory** | `dist` | 静态输出目录 |
| **Root directory** | *(留空)* | 保留仓库根目录以自动挂载 `functions/badges/badge.svg.js` |
| **Custom domain** | `assets.shalr.asia` | 绑定自定义域名 |

部署后可用 `GET` 请求验证响应头与 SVG 输出：

```bash
curl -sD - -o /dev/null https://assets.shalr.asia/badges/mit.svg
curl -sD - -o /dev/null "https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky"
```

---

## 兼容性与已知限制

- **跨平台字体差异**：SVG 不内嵌外部字体，使用系统无衬线字体回退并结合内置字宽表估算宽度；不同操作系统的字形或复杂组合 Emoji 可能存在轻微宽度偏差。
- **预览台交互范围**：缩放滑杆覆盖 `0.5–2.5`，数字输入框支持完整范围 `0.25–4`；剪贴板复制依赖浏览器权限；未命中预设时生成的静态 Markdown 模板需先导出对应 `.svg` 并部署后方可引用。
- **动态接口宽容策略**：对无效颜色、超长文本或越界缩放采取自动回退或截断策略并仍返回 HTTP `200`，以确保 README 图片不裂图。

---

## 开源许可证

本项目基于 [MIT License](./LICENSE) 开源。

---

## 关于奇思妙想实验室

本项目由 **奇思妙想实验室（shalr's little laboratory）** 开源维护：

- 实验室主站：[https://www.shalr.asia](https://www.shalr.asia)
- 作品站（opus）：[https://opus.shalr.asia](https://opus.shalr.asia)
- 事故站（error）：[https://error.shalr.asia](https://error.shalr.asia)
- 猫猫徽章服务：[https://assets.shalr.asia](https://assets.shalr.asia)
