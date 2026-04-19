import {Box, Text} from 'ink';
import {t} from '../i18n/index.js';

interface EvidencePanelProps {
  lines: string[];
}

export function EvidencePanel({lines}: EvidencePanelProps) {
  return (
    <Box flexDirection="column" marginTop={1}>
      <Text bold>{t('evidenceTitle')}</Text>
      {lines.map(line => (
        <Text key={line}>{line}</Text>
      ))}
    </Box>
  );
}
