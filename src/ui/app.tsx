import {useMemo, useReducer, useState} from 'react';
import {Box, Text, useApp, useInput} from 'ink';
import {runVerification} from '../app/run-verification.js';
import {appReducer, createInitialAppState} from '../app/app-state.js';
import type {LanguageRegistry} from '../languages/language-registry.js';
import {EvidencePanel} from './components/evidence-panel.js';
import {GuideLinkPanel} from './components/guide-link-panel.js';
import {GuidePage} from './components/guide-page.js';
import {LanguageList} from './components/language-list.js';
import {StatusPanel} from './components/status-panel.js';
import {buildGuideSections} from './language-guides.js';
import {buildEvidenceLines, buildStatusLines} from './view-model.js';
import {getLanguage, t, toggleLanguage} from './i18n/index.js';

interface AppProps {
  registry: LanguageRegistry;
}

export function App({registry}: AppProps) {
  const providers = registry.list();
  const {exit} = useApp();
  const [state, dispatch] = useReducer(appReducer, undefined, createInitialAppState);
  // Track language in React state so that toggling triggers a re-render.
  const [lang, setLang] = useState(() => getLanguage());

  const selected = providers[state.selectedIndex];
  const statusLines = useMemo(
    () => buildStatusLines(state.phase, state.lastReport, state.lastCompletedAt, lang),
    [state.phase, state.lastReport, state.lastCompletedAt, lang]
  );
  const evidenceLines = useMemo(() => buildEvidenceLines(state.lastReport, lang), [state.lastReport, lang]);
  const guideSections = useMemo(
    () => buildGuideSections(selected?.definition.id ?? '', lang),
    [selected?.definition.id, lang]
  );

  async function verifySelected(): Promise<void> {
    if (!selected) {
      return;
    }

    dispatch({type: 'verificationStarted'});
    const result = await runVerification(registry, selected.definition.id);
    for (const phase of result.phases) {
      dispatch({type: 'phaseChanged', phase});
    }
    dispatch({type: 'verificationCompleted', report: result.report});
  }

  useInput((input, key) => {
    if (state.view === 'guide') {
      if (input === 'b' || key.escape) {
        dispatch({type: 'guideClosed'});
      }

      return;
    }

    if (key.upArrow) {
      dispatch({type: 'select', index: Math.max(0, state.selectedIndex - 1)});
      return;
    }

    if (key.downArrow) {
      dispatch({type: 'select', index: Math.min(providers.length - 1, state.selectedIndex + 1)});
      return;
    }

    if (key.return) {
      void verifySelected();
      return;
    }

    if (input === 'r') {
      void verifySelected();
      return;
    }

    if (input === 'g') {
      dispatch({type: 'guideOpened'});
      return;
    }

    if (input === 'l') {
      const next = toggleLanguage();
      setLang(next);
      return;
    }

    if (input === 'q') {
      exit();
    }
  });

  if (state.view === 'guide') {
    return (
      <GuidePage
        languageLabel={selected?.definition.displayName ?? t('unknownLanguage')}
        sections={guideSections}
      />
    );
  }

  return (
    <Box flexDirection="column">
      <Text bold>{t('appTitle')}</Text>
      <Text dimColor>{t('appHint')}</Text>
      <Box marginTop={1}>
        <LanguageList
          languages={providers.map(provider => ({
            id: provider.definition.id,
            label: provider.definition.displayName
          }))}
          selectedIndex={state.selectedIndex}
        />
        <Box flexDirection="column" marginLeft={2}>
          <StatusPanel lines={statusLines} issues={state.lastReport?.issues ?? []} />
          <EvidencePanel lines={evidenceLines} />
          <GuideLinkPanel />
        </Box>
      </Box>
    </Box>
  );
}
