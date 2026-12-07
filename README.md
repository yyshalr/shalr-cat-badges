<div align="center">

# 奇思妙想实验室 · Cat Badges

**可参数化、自适应宽度的纯 SVG 猫猫徽章生成器**

为开源项目 GitHub README 而生的轻量矢量徽章系统——严格还原 Illustrator 手绘轮廓、16 种低饱和柔彩配色、零外部依赖、原生适配 Cloudflare Pages 静态托管与动态生成。

<p>
  <a href="./LICENSE"><img src="./badges/mit.svg" alt="License: MIT" height="44"></a>
  <img src="./badges/stable.svg" alt="Status: Stable" height="44">
  <img src="./badges/javascript.svg" alt="Language: JavaScript" height="44">
  <img src="./badges/version-1.0.0.svg" alt="Version: v1.0.0" height="44">
</p>

<p>
  <a href="#-快速使用">快速使用</a> ·
  <a href="#-预设徽章画廊">预设画廊</a> ·
  <a href="#-16-种低饱和预设色板">预设色板</a> ·
  <a href="#-本地使用与预览台">可视化预览台</a> ·
  <a href="#-部署到-cloudflare-pages">Cloudflare Pages 部署</a>
</p>

<p>
  🌐 <strong>在线预览生成器</strong>：<a href="https://assets.shalr.asia">https://assets.shalr.asia</a>
</p>

</div>

---

## ✨ 特性一览

- **原稿级矢量还原**：猫猫头部、双耳、双眼、微笑与四芒星装饰严格提取自 Illustrator 原稿，在任意文本宽度下保持固定比例不变形。
- **自适应宽度与防拉伸波浪**：根据标题与内容实际字宽动态延展右侧胶囊区；底部波浪采用连续定波长路径配合 SVG `<clipPath>` 裁剪，杜绝横向拉伸失真。
- **统一低饱和色彩引擎**：内置 16 种低饱和度预设主色并支持任意自定义 HEX，由统一算法派生主色、波浪、微熏柔白底色与通过 WCAG 高可读校验（`≥ 7.0:1` 底色 / `≥ 6.2:1` 波浪）的深墨文字色，在 GitHub 浅色与深色模式下均清晰锐利。
- **极简轻量与安全输出**：纯 SVG 矢量（单枚约 `2.3 KB`），无位图、无客户端 JS、无外部字体或图片依赖；全量 XML 转义与参数校验，阻断脚本与标签注入。
- **静态 + 动态双模式**：同一份零依赖核心代码同时驱动本地 CLI 静态导出、离线 HTML 预览台与 Cloudflare Pages Functions 动态接口。

---

## 🎨 预设徽章画廊

全部 **29 枚** 静态预设均位于 [`badges/`](./badges/) 目录，由统一生成器自动产出，可直接在 README 中引用：

**LICENSE**

<p>
  <img src="./badges/mit.svg" alt="MIT" height="42">
  <img src="./badges/apache-2.0.svg" alt="Apache 2.0" height="42">
  <img src="./badges/gpl-3.0.svg" alt="GPL 3.0" height="42">
  <img src="./badges/bsd.svg" alt="BSD" height="42">
  <img src="./badges/agpl.svg" alt="AGPL" height="42">
</p>

**STATUS**

<p>
  <img src="./badges/stable.svg" alt="Stable" height="42">
  <img src="./badges/beta.svg" alt="Beta" height="42">
  <img src="./badges/alpha.svg" alt="Alpha" height="42">
  <img src="./badges/preview.svg" alt="Preview" height="42">
  <img src="./badges/archived.svg" alt="Archived" height="42">
  <img src="./badges/wip.svg" alt="WIP" height="42">
</p>

**LANGUAGE**

<p>
  <img src="./badges/javascript.svg" alt="JavaScript" height="42">
  <img src="./badges/typescript.svg" alt="TypeScript" height="42">
  <img src="./badges/python.svg" alt="Python" height="42">
  <img src="./badges/swift.svg" alt="Swift" height="42">
  <img src="./badges/c.svg" alt="C" height="42">
  <img src="./badges/cpp.svg" alt="C++" height="42">
  <img src="./badges/rust.svg" alt="Rust" height="42">
  <img src="./badges/go.svg" alt="Go" height="42">
</p>

**FRAMEWORK**

<p>
  <img src="./badges/react.svg" alt="React" height="42">
  <img src="./badges/vue.svg" alt="Vue" height="42">
  <img src="./badges/swiftui.svg" alt="SwiftUI" height="42">
  <img src="./badges/nextjs.svg" alt="Next.js" height="42">
</p>

**PLATFORM & VERSION**

<p>
  <img src="./badges/macos.svg" alt="macOS" height="42">
  <img src="./badges/windows.svg" alt="Windows" height="42">
  <img src="./badges/linux.svg" alt="Linux" height="42">
  <img src="./badges/android.svg" alt="Android" height="42">
  <img src="./badges/ios.svg" alt="iOS" height="42">
  <img src="./badges/version-1.0.0.svg" alt="v1.0.0" height="42">
</p>

<details>
<summary>展开查看全部静态文件映射表（29 枚）</summary>

| 类别 | 文件名（`badges/<file>`） |
| --- | --- |
| **LICENSE** | `mit.svg` · `apache-2.0.svg` · `gpl-3.0.svg` · `bsd.svg` · `agpl.svg` |
| **STATUS** | `stable.svg` · `beta.svg` · `alpha.svg` · `preview.svg` · `archived.svg` · `wip.svg` |
| **LANGUAGE** | `javascript.svg` · `typescript.svg` · `python.svg` · `swift.svg` · `c.svg` · `cpp.svg` · `rust.svg` · `go.svg` |
| **FRAMEWORK** | `react.svg` · `vue.svg` · `swiftui.svg` · `nextjs.svg` |
| **PLATFORM** | `macos.svg` · `windows.svg` · `linux.svg` · `android.svg` · `ios.svg` |
| **VERSION** | `version-1.0.0.svg`（支持通过动态参数或 CLI 生成任意版本号） |

</details>

---

## 🚀 快速使用

### 1. 静态预设引用

```markdown
![MIT](https://assets.shalr.asia/badges/mit.svg)
![Stable](https://assets.shalr.asia/badges/stable.svg)
![React](https://assets.shalr.asia/badges/react.svg)
```

### 2. 动态参数引用

部署至 Cloudflare Pages 后，可通过 `/badges/badge.svg` 动态按需生成任意文案、配色与缩放比例的徽章：

```markdown
![React 19](https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky)
![Version](https://assets.shalr.asia/badges/badge.svg?label=VERSION&value=v2.0.0&color=lavender&scale=1)
![Custom](https://assets.shalr.asia/badges/badge.svg?label=SHALR&value=%E7%8C%AB%E7%8C%AB&color=FF6B9D)
```

### 参数规范

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | `""` | 上方副标题（最长 48 字符，自动剔除控制字符并 XML 转义） |
| `value` | `string` | `""` | 下方主要内容（最长 80 字符；若两者皆空自动回退 `BADGE / Cat`） |
| `color` | `string` | `lavender` | 16 种预设色名（不区分大小写）或 3/6 位自定义 HEX（如 `649FBC` / `#649FBC`） |
| `scale` | `number` | `1` | 等比例缩放倍率，范围 `0.25` ～ `4`（`scale=1` 时高度为 `48px`） |

---

## 🌈 16 种低饱和预设色板

所有配色共用同一套矢量结构，也支持在 `color` 参数中传入任意自定义 HEX 色值：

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

## 🛠️ 本地使用与预览台

### 在线与离线可视化预览台

直接访问在线预览生成器 [https://assets.shalr.asia](https://assets.shalr.asia)，或本地双击打开 [`preview/index.html`](./preview/index.html)（无需本地服务器与网络环境）：

- 实时修改 `label`、`value` 与 `scale`，即时查看自适应宽度与排版效果
- 一键切换 16 种预设主色或通过取色器输入自定义 HEX，实时查看派生色值与 WCAG 对比度
- 支持 GitHub 浅色 / GitHub 深色 / 透明棋盘三种背景切换与 README 多徽章并排模拟
- 一键复制动态 / 静态 Markdown、HTML 引用代码、SVG 源码，或直接导出 `.svg` 文件

### CLI 与 JavaScript API（Node.js >= 18，零依赖）

```bash
# 批量生成静态预设、更新离线预览台并构建 dist/ 部署目录
npm run build

# 命令行导出单枚自定义 SVG 徽章
node src/cli.mjs generate --label VERSION --value "v1.2.0" --color sky --scale 1 --out v1.2.0.svg

# 运行全部自动化单元测试与安全校验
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

## ☁️ 部署到 Cloudflare Pages

本仓库已原生适配 **Cloudflare Pages**，无需额外后端服务器即可同时提供静态预设徽章、在线预览台与动态 SVG 接口：

1. 在 Cloudflare Dashboard 进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择本仓库 `yyshalr/shalr-cat-badges`。
2. 按下表填写构建配置：

| 配置项 | 填写值 | 说明 |
| --- | --- | --- |
| **Production branch** | `main` | 生产分支 |
| **Build command** | `npm run build` | 零依赖构建，自动产出 `dist/` 与 `_headers` |
| **Build output directory** | `dist` | 静态站点输出目录 |
| **Root directory** | *(留空)* | 保留仓库根目录以便自动挂载 `functions/badges/badge.svg.js` |

3. 在项目 **Custom domains** 中绑定自定义域名 `assets.shalr.asia`。

部署完成后可运行以下命令验收线上接口与安全响应头：

```bash
curl -sI https://assets.shalr.asia/badges/mit.svg
curl -sI "https://assets.shalr.asia/badges/badge.svg?label=FRAMEWORK&value=React%2019&color=sky"
```

---

## 📂 目录结构

```text
shalr-cat-badges/
├── src/
│   ├── badge.mjs              # SVG 核心生成器（原稿几何 + clipPath 波浪 + 安全校验）
│   ├── colors.mjs             # 16 种预设主色 + 统一 WCAG 配色派生算法
│   ├── measure.mjs            # 无依赖文本宽度估算（Helvetica / CJK）
│   ├── presets.mjs            # 29 枚静态预设配置清单
│   └── cli.mjs                # 本地 CLI 与 Cloudflare Pages 构建脚本
├── functions/
│   └── badges/
│       └── badge.svg.js       # Cloudflare Pages Function 动态生成接口
├── badges/                    # 29 枚预生成静态 SVG 徽章与 manifest.json
├── preview/
│   ├── template.html          # HTML 预览台源码模板
│   └── index.html             # 离线自包含 HTML 预览台
├── tests/
│   └── verify.mjs             # 自动化测试套件（配色、几何、边界与防注入）
├── LICENSE                    # MIT 开源许可证
├── package.json
└── README.md
```

---

## 🌌 奇思妙想实验室关联站点

- 实验室主站（main）：[https://www.shalr.asia/](https://www.shalr.asia/)
- 作品站（opus）：[https://opus.shalr.asia/](https://opus.shalr.asia/)
- 事故站（error）：[https://error.shalr.asia/](https://error.shalr.asia/)

## 📄 开源协议

本项目采用 [MIT License](./LICENSE) 开源，欢迎自由使用、修改与二次分发。
