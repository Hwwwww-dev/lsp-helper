import type {Translations} from './types.js';

export const en: Translations = {
  // app.tsx
  appTitle: 'LSP Helper',
  appHint: 'Enter: verify  r: retry  g: guide  l: language  q: quit',
  unknownLanguage: 'Unknown language',

  // status-panel.tsx
  statusTitle: 'Test Results',
  issuesTitle: 'Issues',
  noIssues: 'None',

  // evidence-panel.tsx
  evidenceTitle: 'Run Details',

  // guide-link-panel.tsx
  moreTitle: 'More',
  viewGuide: '👉 View guide',
  pressGToOpen: 'Press g to open',

  // guide-page.tsx
  officialGuide: ' · Official Guide',
  backToResults: '← Back to results: press b or Esc',

  // view-model.ts
  phaseLabel: 'Phase: ',
  statusLabel: 'Status: ',
  languageLabel: 'Language: ',
  summaryLabel: 'Summary: ',
  timeLabel: 'Time: ',
  noData: 'No data',

  // language-guides.ts
  intro: 'Introduction',
  claudePluginInstall: 'Claude Code Plugin Install',
  reference: 'Reference: ',
  claudeCodeRun: 'Run in Claude Code: ',
  guide: 'Guide',
  noGuide: 'No official install guide available for this language.'
};
