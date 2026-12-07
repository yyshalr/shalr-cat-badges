/**
 * 奇思妙想实验室 · 预设静态徽章清单
 * 覆盖 LICENSE / STATUS / LANGUAGE / FRAMEWORK / PLATFORM / VERSION 六大常用类别
 */

export const PRESET_BADGES = Object.freeze([
  // LICENSE
  { slug: 'mit',        category: 'LICENSE',   label: 'LICENSE',   value: 'MIT',        color: 'lavender' },
  { slug: 'apache-2.0', category: 'LICENSE',   label: 'LICENSE',   value: 'Apache 2.0', color: 'lilac' },
  { slug: 'gpl-3.0',    category: 'LICENSE',   label: 'LICENSE',   value: 'GPL 3.0',    color: 'indigo' },
  { slug: 'bsd',        category: 'LICENSE',   label: 'LICENSE',   value: 'BSD',        color: 'mist' },
  { slug: 'agpl',       category: 'LICENSE',   label: 'LICENSE',   value: 'AGPL',       color: 'berry' },

  // STATUS
  { slug: 'stable',     category: 'STATUS',    label: 'STATUS',    value: 'Stable',     color: 'mint' },
  { slug: 'beta',       category: 'STATUS',    label: 'STATUS',    value: 'Beta',       color: 'amber' },
  { slug: 'alpha',      category: 'STATUS',    label: 'STATUS',    value: 'Alpha',      color: 'coral' },
  { slug: 'preview',    category: 'STATUS',    label: 'STATUS',    value: 'Preview',    color: 'lilac' },
  { slug: 'archived',   category: 'STATUS',    label: 'STATUS',    value: 'Archived',   color: 'gray' },
  { slug: 'wip',        category: 'STATUS',    label: 'STATUS',    value: 'WIP',        color: 'peach' },

  // LANGUAGE
  { slug: 'javascript', category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'JavaScript', color: 'cream' },
  { slug: 'typescript', category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'TypeScript', color: 'sky' },
  { slug: 'python',     category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'Python',     color: 'teal' },
  { slug: 'swift',      category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'Swift',      color: 'peach' },
  { slug: 'c',          category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'C',          color: 'mist' },
  { slug: 'cpp',        category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'C++',        color: 'indigo' },
  { slug: 'rust',       category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'Rust',       color: 'latte' },
  { slug: 'go',         category: 'LANGUAGE',  label: 'LANGUAGE',  value: 'Go',         color: 'teal' },

  // FRAMEWORK
  { slug: 'react',      category: 'FRAMEWORK', label: 'FRAMEWORK', value: 'React',      color: 'sky' },
  { slug: 'vue',        category: 'FRAMEWORK', label: 'FRAMEWORK', value: 'Vue',        color: 'mint' },
  { slug: 'swiftui',    category: 'FRAMEWORK', label: 'FRAMEWORK', value: 'SwiftUI',    color: 'indigo' },
  { slug: 'nextjs',     category: 'FRAMEWORK', label: 'FRAMEWORK', value: 'Next.js',    color: 'gray' },

  // PLATFORM
  { slug: 'macos',      category: 'PLATFORM',  label: 'PLATFORM',  value: 'macOS',      color: 'gray' },
  { slug: 'windows',    category: 'PLATFORM',  label: 'PLATFORM',  value: 'Windows',    color: 'sky' },
  { slug: 'linux',      category: 'PLATFORM',  label: 'PLATFORM',  value: 'Linux',      color: 'olive' },
  { slug: 'android',    category: 'PLATFORM',  label: 'PLATFORM',  value: 'Android',    color: 'forest' },
  { slug: 'ios',        category: 'PLATFORM',  label: 'PLATFORM',  value: 'iOS',        color: 'mist' },

  // VERSION（静态示例，同时支持任意自定义版本号参数生成）
  { slug: 'version-1.0.0', category: 'VERSION', label: 'VERSION',  value: 'v1.0.0',     color: 'lavender' }
]);
