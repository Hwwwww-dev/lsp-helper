import {Box, Text} from 'ink';
import type {GuideSection} from '../language-guides.js';
import {t} from '../i18n/index.js';

interface GuidePageProps {
  languageLabel: string;
  sections: GuideSection[];
}

export function GuidePage({languageLabel, sections}: GuidePageProps) {
  return (
    <Box flexDirection="column">
      <Box>
        <Text bold color="cyan">{languageLabel}</Text>
        <Text bold>{t('officialGuide')}</Text>
      </Box>
      <Text dimColor>{t('backToResults')}</Text>
      <Box flexDirection="column" marginTop={1}>
        {sections.map(section => (
          <Box key={section.title} flexDirection="column" marginBottom={1}>
            <Text color="cyan">{section.title}</Text>
            {section.lines.map(line => (
              <Text key={`${section.title}:${line}`}>- {line}</Text>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
