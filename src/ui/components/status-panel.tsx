import {Box, Text} from 'ink';
import type {VerificationIssue} from '../../domain/base-language-provider.js';
import {t} from '../i18n/index.js';

interface StatusPanelProps {
  lines: string[];
  issues: VerificationIssue[];
}

export function StatusPanel({lines, issues}: StatusPanelProps) {
  return (
    <Box flexDirection="column">
      <Text bold>{t('statusTitle')}</Text>
      {lines.map(line => (
        <Text key={line} color={statusColor(line)}>
          {line}
        </Text>
      ))}
      <Text bold color="yellow">
        {t('issuesTitle')}
      </Text>
      {issues.length === 0 ? <Text>{t('noIssues')}</Text> : null}
      {issues.map(issue => (
        <Text
          key={`${issue.code}:${issue.message}`}
          color={issue.severity === 'blocking' ? 'red' : issue.severity === 'warning' ? 'yellow' : 'gray'}
        >
          [{issue.severity}] {issue.code}: {issue.message}
        </Text>
      ))}
    </Box>
  );
}

// Matches both "状态: passed" (zh) and "Status: passed" (en)
export function statusColor(line: string): 'green' | 'red' | undefined {
  if (line === '状态: passed' || line === 'Status: passed') {
    return 'green';
  }

  if (line === '状态: failed' || line === 'Status: failed') {
    return 'red';
  }

  return undefined;
}
