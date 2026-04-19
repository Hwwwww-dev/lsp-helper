import type {Translations} from './types.js';

export const zh: Translations = {
  // app.tsx
  appTitle: 'LSP Helper',
  appHint: 'Enter: 验证  r: 重试  g: 指南  l: 切换语言  q: 退出',
  unknownLanguage: '未知语言',

  // status-panel.tsx
  statusTitle: '测试结果',
  issuesTitle: '问题',
  noIssues: '无',

  // evidence-panel.tsx
  evidenceTitle: '运行详情',

  // guide-link-panel.tsx
  moreTitle: '更多',
  viewGuide: '👉 查看指南',
  pressGToOpen: '按 g 打开',

  // guide-page.tsx
  officialGuide: ' · 官方指南',
  backToResults: '← 返回测试结果：按 b 或 Esc',

  // view-model.ts
  phaseLabel: '阶段: ',
  statusLabel: '状态: ',
  languageLabel: '语言: ',
  summaryLabel: '摘要: ',
  timeLabel: '时间: ',
  noData: '暂无数据',

  // language-guides.ts
  intro: '介绍',
  claudePluginInstall: 'Claude Code 插件安装',
  reference: '参考: ',
  claudeCodeRun: '在 Claude Code 中执行: ',
  guide: '指南',
  noGuide: '暂无该语言的官方安装指南。'
};
