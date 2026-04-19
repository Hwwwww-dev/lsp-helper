import {Box, Text} from 'ink';
import {t} from '../i18n/index.js';

export function GuideLinkPanel() {
  return (
    <Box flexDirection="column" marginTop={1}>
      <Text bold>{t('moreTitle')}</Text>
      <Text>{t('viewGuide')}</Text>
      <Text dimColor>{t('pressGToOpen')}</Text>
    </Box>
  );
}
