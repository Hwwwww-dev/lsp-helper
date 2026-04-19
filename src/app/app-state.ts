import type {VerificationPhase, VerificationReport} from '../domain/base-language-provider.js';

export interface AppState {
  selectedIndex: number;
  phase: VerificationPhase;
  isRunning: boolean;
  view: 'main' | 'guide';
  lastReport?: VerificationReport;
  lastCompletedAt?: Date;
}

export type AppAction =
  | {type: 'select'; index: number}
  | {type: 'guideOpened'}
  | {type: 'guideClosed'}
  | {type: 'verificationStarted'}
  | {type: 'phaseChanged'; phase: VerificationPhase}
  | {type: 'verificationCompleted'; report: VerificationReport};

export function createInitialAppState(): AppState {
  return {
    selectedIndex: 0,
    phase: 'idle',
    view: 'main',
    isRunning: false
  };
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'select':
      return {
        ...state,
        selectedIndex: action.index
      };
    case 'guideOpened':
      return {
        ...state,
        view: 'guide'
      };
    case 'guideClosed':
      return {
        ...state,
        view: 'main'
      };
    case 'verificationStarted':
      return {
        ...state,
        isRunning: true,
        phase: 'discovering',
        lastReport: undefined,
        lastCompletedAt: undefined
      };
    case 'phaseChanged':
      return {
        ...state,
        phase: action.phase
      };
    case 'verificationCompleted':
      return {
        ...state,
        isRunning: false,
        phase: action.report.finalStatus === 'passed' ? 'passed' : 'failed',
        lastReport: action.report,
        lastCompletedAt: new Date()
      };
    default:
      return state;
  }
}
