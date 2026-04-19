import {Box, Text} from 'ink';

interface LanguageListProps {
  languages: Array<{id: string; label: string}>;
  selectedIndex: number;
}

export function LanguageList({languages, selectedIndex}: LanguageListProps) {
  return (
    <Box flexDirection="column">
      {languages.map((language, index) => (
        <Text key={language.id} color={index === selectedIndex ? 'cyan' : undefined}>
          {index === selectedIndex ? '> ' : '  '}
          {language.label}
        </Text>
      ))}
    </Box>
  );
}
