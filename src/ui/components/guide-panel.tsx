import {Box, Text} from 'ink';
import type {GuideSection} from '../language-guides.js';

interface GuidePanelProps {
  sections: GuideSection[];
}

export function GuidePanel({sections}: GuidePanelProps) {
  return (
    <Box flexDirection="column">
      <Text bold>官方指南</Text>
      {sections.map(section => (
        <Box key={section.title} flexDirection="column" marginTop={1}>
          <Text color="cyan">{section.title}</Text>
          {section.lines.map(line => (
            <Text key={`${section.title}:${line}`}>- {line}</Text>
          ))}
        </Box>
      ))}
    </Box>
  );
}
