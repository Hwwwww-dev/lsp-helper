export type Language = 'en' | 'zh';

export interface Translations {
  // app.tsx
  appTitle: string;
  appHint: string;
  unknownLanguage: string;

  // status-panel.tsx
  statusTitle: string;
  issuesTitle: string;
  noIssues: string;

  // evidence-panel.tsx
  evidenceTitle: string;

  // guide-link-panel.tsx
  moreTitle: string;
  viewGuide: string;
  pressGToOpen: string;

  // guide-page.tsx
  officialGuide: string;
  backToResults: string;

  // view-model.ts
  phaseLabel: string;
  statusLabel: string;
  languageLabel: string;
  summaryLabel: string;
  timeLabel: string;
  noData: string;

  // language-guides.ts
  intro: string;
  claudePluginInstall: string;
  reference: string;
  claudeCodeRun: string;
  guide: string;
  noGuide: string;
}
