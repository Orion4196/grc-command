import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Languages,
  Layers,
  Menu,
  RotateCcw,
  Shield,
  Sliders,
  X,
} from 'lucide-react';
import { INITIAL_APP_STATE, INTERVIEW_QUESTIONS, OWNERSHIP_SCENARIOS } from './data/demoData';
import { GLOSSARY_TERMS } from './data/glossaryData';
import {
  AppTab,
  DefenseLine,
  ExceptionDecisionStatus,
  GrcAppState,
  IrmSubView,
  InterviewUserDraft,
  TestOutcome,
} from './types/grc';
import { JargonProvider } from './context/JargonContext';
import { ThreeLinesHub } from './components/ThreeLinesHub';
import { IrmSimulator } from './components/IrmSimulator';
import { InterviewSimulator } from './components/InterviewSimulator';
import { JargonGlossary } from './components/JargonGlossary';
import { ConfirmResetModal } from './components/ConfirmResetModal';

const STORAGE_KEY = 'grc_command_workbench_v1';

function loadInitialState(): GrcAppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<GrcAppState>;
    return {
      ...INITIAL_APP_STATE,
      ...parsed,
      controls: Array.isArray(parsed.controls) && parsed.controls.length > 0
        ? parsed.controls
        : INITIAL_APP_STATE.controls,
      exceptions: Array.isArray(parsed.exceptions) && parsed.exceptions.length > 0
        ? parsed.exceptions
        : INITIAL_APP_STATE.exceptions,
      governanceLog: Array.isArray(parsed.governanceLog)
        ? parsed.governanceLog
        : INITIAL_APP_STATE.governanceLog,
      sorterAnswers: parsed.sorterAnswers ?? {},
      interviewDrafts: parsed.interviewDrafts ?? {},
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

interface NavItem {
  id: AppTab;
  label: string;
  shortSubtitle: string;
  icon: typeof Shield;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: '3lod',
    label: 'Three Lines of Defense',
    shortSubtitle: '3LoD & Governance Hub',
    icon: Layers,
  },
  {
    id: 'irm',
    label: 'IRM Operations Simulator',
    shortSubtitle: 'Controls, Exceptions & KRIs',
    icon: Sliders,
  },
  {
    id: 'interview',
    label: 'AVP Interview Simulator',
    shortSubtitle: '10 Executive Scenarios',
    icon: Briefcase,
  },
  {
    id: 'glossary',
    label: 'GRC Jargon Cheat Sheet',
    shortSubtitle: `${GLOSSARY_TERMS.length} Executive Terms`,
    icon: BookOpen,
  },
];

export default function App() {
  const [state, setState] = useState<GrcAppState>(loadInitialState);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [focusedGlossaryKey, setFocusedGlossaryKey] = useState<string | null>(null);

  // Persist every edit seamlessly to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [state]);

  const setActiveTab = useCallback((tab: AppTab) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
    setMobileMenuOpen(false);
  }, []);

  const handleJumpToGlossary = useCallback((termKey: string) => {
    setFocusedGlossaryKey(termKey);
    setState((prev) => ({ ...prev, activeTab: 'glossary' }));
    setMobileMenuOpen(false);
  }, []);

  const handleToggleTranslator = useCallback(() => {
    setState((prev) => ({ ...prev, jargonTranslatorOn: !prev.jargonTranslatorOn }));
  }, []);

  const handleSelectSorterAnswer = useCallback((scenarioId: string, line: DefenseLine) => {
    setState((prev) => ({
      ...prev,
      sorterAnswers: { ...prev.sorterAnswers, [scenarioId]: line },
    }));
  }, []);

  const handleClearSorter = useCallback(() => {
    setState((prev) => ({ ...prev, sorterAnswers: {} }));
  }, []);

  const handleChangeIrmSubView = useCallback((view: IrmSubView) => {
    setState((prev) => ({ ...prev, irmSubView: view }));
  }, []);

  const handleUpdateControlTest = useCallback(
    (controlId: string, field: 'tod' | 'toe', outcome: TestOutcome) => {
      setState((prev) => ({
        ...prev,
        controls: prev.controls.map((c) =>
          c.id === controlId
            ? {
                ...c,
                [field]: outcome,
                lastTested: new Date().toISOString().slice(0, 10),
              }
            : c
        ),
        governanceLog: [
          {
            id: `log-${Date.now()}`,
            recordId: controlId,
            action: `Updated ${field.toUpperCase()} → ${outcome}`,
            rationale: `Assurance test result updated in Control Assurance register; KCI Control Effectiveness Rate recalculated.`,
            timestamp: formatNowTime(),
          },
          ...prev.governanceLog.slice(0, 19),
        ],
      }));
    },
    []
  );

  const handleDecideException = useCallback(
    (
      exceptionId: string,
      decision: ExceptionDecisionStatus,
      actionLabel: string,
      rationale: string
    ) => {
      const now = formatNowTime();
      setState((prev) => ({
        ...prev,
        exceptions: prev.exceptions.map((item) =>
          item.id === exceptionId
            ? {
                ...item,
                status: decision,
                decisionNote: decision === 'Pending Review' ? undefined : rationale,
                decisionTimestamp: decision === 'Pending Review' ? undefined : now,
              }
            : item
        ),
        governanceLog: [
          {
            id: `log-${Date.now()}`,
            recordId: exceptionId,
            action: actionLabel,
            rationale,
            timestamp: now,
          },
          ...prev.governanceLog.slice(0, 19),
        ],
      }));
    },
    []
  );

  const handleAdjustUnpatchedBase = useCallback((nextPct: number) => {
    setState((prev) => ({
      ...prev,
      unpatchedAssetPctBase: Number(nextPct.toFixed(1)),
    }));
  }, []);

  const handleUpdateInterviewDraft = useCallback(
    (questionId: string, patch: Partial<InterviewUserDraft>) => {
      setState((prev) => {
        const existing: InterviewUserDraft = prev.interviewDrafts[questionId] ?? {
          answer: '',
          readiness: 'Not Started',
          frameworkRevealed: false,
        };
        return {
          ...prev,
          interviewDrafts: {
            ...prev.interviewDrafts,
            [questionId]: { ...existing, ...patch },
          },
        };
      });
    },
    []
  );

  const handleConfirmReset = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setFocusedGlossaryKey(null);
    setState(INITIAL_APP_STATE);
    setResetModalOpen(false);
  }, []);

  // Sidebar progress indicators (real user progress, zero hallucinated telemetry)
  const sidebarProgress = useMemo(() => {
    const sorterCorrect = OWNERSHIP_SCENARIOS.filter(
      (s) => state.sorterAnswers[s.id] === s.correctLine
    ).length;
    const pendingExceptions = state.exceptions.filter(
      (e) => e.status === 'Pending Review'
    ).length;
    const interviewReady = INTERVIEW_QUESTIONS.filter(
      (q) => state.interviewDrafts[q.id]?.readiness === 'Interview Ready'
    ).length;
    return { sorterCorrect, pendingExceptions, interviewReady };
  }, [state.sorterAnswers, state.exceptions, state.interviewDrafts]);

  const activeNav = NAV_ITEMS.find((n) => n.id === state.activeTab) ?? NAV_ITEMS[0];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-slate-900 text-slate-100">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Shield className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold tracking-tight text-white truncate">
                GRC Command
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                Enterprise IRM & AVP Prep
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1" aria-label="Main modules">
          <div className="px-2.5 pb-1.5 pt-1 text-[11px] font-medium text-slate-400">
            Workbench Modules
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = state.activeTab === item.id;
            const badgeText =
              item.id === '3lod'
                ? `${sidebarProgress.sorterCorrect}/${OWNERSHIP_SCENARIOS.length}`
                : item.id === 'irm'
                  ? `${sidebarProgress.pendingExceptions} open`
                  : item.id === 'interview'
                    ? `${sidebarProgress.interviewReady}/${INTERVIEW_QUESTIONS.length}`
                    : `${GLOSSARY_TERMS.length}`;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`group flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{item.label}</div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {item.shortSubtitle}
                    </div>
                  </div>
                </div>
                <span
                  className={`font-mono text-[10px] tabular-nums shrink-0 ${
                    active ? 'text-indigo-300' : 'text-slate-500'
                  }`}
                >
                  {badgeText}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Workspace Context */}
      <div className="border-t border-slate-800 p-4 space-y-3">
        <div className="rounded-lg bg-slate-800/70 border border-slate-700/70 p-3 text-xs">
          <div className="font-medium text-slate-200">Meridian FinTech Holdings</div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            Simulated 2LoD Enterprise GRC Environment · Local Storage Sync
          </div>
        </div>
        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );

  return (
    <JargonProvider
      translatorOn={state.jargonTranslatorOn}
      onJumpToGlossary={handleJumpToGlossary}
    >
      <div className="min-h-screen bg-slate-50 text-slate-900 flex">
        {/* Desktop Fixed Slate Sidebar */}
        <aside className="hidden lg:block lg:w-64 lg:shrink-0 border-r border-slate-800 sticky top-0 h-screen">
          {renderSidebarContent()}
        </aside>

        {/* Mobile Drawer Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/50"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-50 w-72 max-w-[85vw] h-full shadow-2xl">
              {renderSidebarContent()}
            </div>
          </div>
        )}

        {/* Right Main Viewport */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden shrink-0"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
                <span className="font-semibold text-slate-900 whitespace-nowrap hidden sm:inline">
                  GRC Command
                </span>
                <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                  /
                </span>
                <span className="font-medium text-slate-700 truncate">{activeNav.label}</span>
              </div>
            </div>

            {/* Right Controls: Corporate Jargon Translator Toggle + Reset Demo Data */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={state.jargonTranslatorOn}
                onClick={handleToggleTranslator}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  state.jargonTranslatorOn
                    ? 'border-indigo-200 bg-indigo-50 text-indigo-950 hover:bg-indigo-100/80'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Languages
                  className={`h-3.5 w-3.5 shrink-0 ${
                    state.jargonTranslatorOn ? 'text-indigo-600' : 'text-slate-400'
                  }`}
                />
                <span className="hidden md:inline">Corporate Jargon Translator</span>
                <span className="md:hidden">Jargon Translator</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                    state.jargonTranslatorOn
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {state.jargonTranslatorOn ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setResetModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
                Reset Demo Data
              </button>
            </div>
          </header>

          {/* Subtle Translator Hint Strip when Translator is ON */}
          {state.jargonTranslatorOn && state.activeTab !== 'glossary' && (
            <div className="border-b border-indigo-100 bg-indigo-50/50 px-4 py-2 sm:px-6 lg:px-8 text-xs text-indigo-950 flex flex-wrap items-center justify-between gap-2">
              <span>
                <span className="font-semibold">Jargon Translator Active:</span> Hover or click any{' '}
                <span className="border-b border-dashed border-indigo-500 bg-indigo-100/70 px-1 font-medium rounded-xs">
                  highlighted GRC term
                </span>{' '}
                for plain-English definitions and AVP interview phrasing.
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('glossary')}
                className="font-medium text-indigo-700 hover:text-indigo-900 hover:underline whitespace-nowrap cursor-pointer"
              >
                Browse full glossary →
              </button>
            </div>
          )}

          {/* Main Workspace Content */}
          <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {state.activeTab === '3lod' && (
              <ThreeLinesHub
                sorterAnswers={state.sorterAnswers}
                onSelectSorterAnswer={handleSelectSorterAnswer}
                onClearSorter={handleClearSorter}
              />
            )}

            {state.activeTab === 'irm' && (
              <IrmSimulator
                subView={state.irmSubView}
                onChangeSubView={handleChangeIrmSubView}
                controls={state.controls}
                exceptions={state.exceptions}
                unpatchedAssetPctBase={state.unpatchedAssetPctBase}
                governanceLog={state.governanceLog}
                onUpdateControlTest={handleUpdateControlTest}
                onDecideException={handleDecideException}
                onAdjustUnpatchedBase={handleAdjustUnpatchedBase}
              />
            )}

            {state.activeTab === 'interview' && (
              <InterviewSimulator
                drafts={state.interviewDrafts}
                onUpdateDraft={handleUpdateInterviewDraft}
              />
            )}

            {state.activeTab === 'glossary' && (
              <JargonGlossary
                focusedTermKey={focusedGlossaryKey}
                onClearFocusedTerm={() => setFocusedGlossaryKey(null)}
              />
            )}
          </main>
        </div>

        <ConfirmResetModal
          isOpen={resetModalOpen}
          onCancel={() => setResetModalOpen(false)}
          onConfirm={handleConfirmReset}
        />
      </div>
    </JargonProvider>
  );
}
