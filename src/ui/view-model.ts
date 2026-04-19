import type {VerificationPhase, VerificationReport} from '../domain/base-language-provider.js';
import type {Language} from './i18n/index.js';
import {t} from './i18n/index.js';

export function buildStatusLines(
  phase: VerificationPhase,
  report?: VerificationReport,
  completedAt?: Date,
  _lang?: Language
): string[] {
  if (!report) {
    return [`${t('phaseLabel')}${phase}`];
  }

  return [
    `${t('phaseLabel')}${phase}`,
    `${t('statusLabel')}${report.finalStatus}`,
    `${t('languageLabel')}${report.languageName}`,
    `${t('summaryLabel')}${report.summary}`,
    `${t('timeLabel')}${completedAt ? formatTimestamp(completedAt) : '-'}`
  ];
}

export function buildEvidenceLines(report?: VerificationReport, _lang?: Language): string[] {
  if (!report) {
    return [t('noData')];
  }

  if (report.evidence.length > 0) {
    return report.evidence;
  }

  if (report.commandsTried.length > 0) {
    return report.commandsTried;
  }

  return [t('noData')];
}

function formatTimestamp(date: Date): string {
  const pad = (value: number, width: number): string => value.toString().padStart(width, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1, 2);
  const day = pad(date.getDate(), 2);
  const hours = pad(date.getHours(), 2);
  const minutes = pad(date.getMinutes(), 2);
  const seconds = pad(date.getSeconds(), 2);
  const millis = pad(date.getMilliseconds(), 3);
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${millis}`;
}
