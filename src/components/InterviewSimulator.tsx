import { useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Scale,
  Sparkles,
} from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../data/demoData';
import { GLOSSARY_BY_KEY } from '../data/glossaryData';
import { InterviewReadiness, InterviewUserDraft } from '../types/grc';
import { GrcTerm } from '../context/JargonContext';
import { StatusPill } from './StatusPill';

interface InterviewSimulatorProps {
  drafts: Record<string, InterviewUserDraft>;
  onUpdateDraft: (questionId: string, patch: Partial<InterviewUserDraft>) => void;
}

const DEFAULT_DRAFT: InterviewUserDraft = {
  answer: '',
  readiness: 'Not Started',
  frameworkRevealed: false,
};

export function InterviewSimulator({ drafts, onUpdateDraft }: InterviewSimulatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [filterMode, setFilterMode] = useState<'All' | 'Drafted' | 'Interview Ready'>('All');

  const activeQuestion = INTERVIEW_QUESTIONS[activeIndex] ?? INTERVIEW_QUESTIONS[0];
  const currentDraft: InterviewUserDraft = {
    ...DEFAULT_DRAFT,
    ...(drafts[activeQuestion.id] ?? {}),
  };

  const wordCount = currentDraft.answer
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const estSeconds = wordCount === 0 ? 0 : Math.max(10, Math.round((wordCount / 145) * 60));

  const readyCount = INTERVIEW_QUESTIONS.filter(
    (q) => drafts[q.id]?.readiness === 'Interview Ready'
  ).length;
  const draftedCount = INTERVIEW_QUESTIONS.filter(
    (q) => (drafts[q.id]?.answer?.trim().length ?? 0) > 0
  ).length;

  const visibleQuestions = INTERVIEW_QUESTIONS.filter((q) => {
    const d = drafts[q.id];
    if (filterMode === 'Drafted') return (d?.answer?.trim().length ?? 0) > 0;
    if (filterMode === 'Interview Ready') return d?.readiness === 'Interview Ready';
    return true;
  });

  const handleAnswerChange = (val: string) => {
    const nextReadiness: InterviewReadiness =
      val.trim().length === 0
        ? 'Not Started'
        : currentDraft.readiness === 'Not Started'
          ? 'Drafting'
          : currentDraft.readiness;
    onUpdateDraft(activeQuestion.id, { answer: val, readiness: nextReadiness });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            AVP & Senior Manager Interview Simulator
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Practice 10 high-stakes corporate GRC leadership scenarios. Draft your boardroom
            response first, then compare against the Executive Answer Framework,{' '}
            <GrcTerm termKey="charter">Governance</GrcTerm> principles, and interviewer red flags.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 shrink-0 tabular-nums">
          <div>
            Drafted:{' '}
            <span className="font-mono font-semibold text-slate-900">
              {draftedCount}/{INTERVIEW_QUESTIONS.length}
            </span>
          </div>
          <span className="text-slate-300">|</span>
          <div>
            Interview Ready:{' '}
            <span className="font-mono font-semibold text-emerald-700">
              {readyCount}/{INTERVIEW_QUESTIONS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Master-Detail Interview Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Question Deck Rail */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="border-b border-slate-200 p-3.5 bg-slate-50/70">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800">
                Scenario Deck (10 Questions)
              </span>
              <div className="inline-flex items-center gap-1 rounded-md bg-slate-200/70 p-0.5 text-[11px]">
                {(['All', 'Drafted', 'Interview Ready'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setFilterMode(m)}
                    className={`rounded px-2 py-0.5 font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      filterMode === m
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m === 'Interview Ready' ? 'Ready' : m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
            {visibleQuestions.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                No scenarios match this filter yet.{' '}
                <button
                  type="button"
                  onClick={() => setFilterMode('All')}
                  className="font-medium text-indigo-700 hover:underline"
                >
                  Show all 10
                </button>
              </div>
            ) : (
              visibleQuestions.map((q) => {
                const idx = INTERVIEW_QUESTIONS.findIndex((item) => item.id === q.id);
                const isSelected = idx === activeIndex;
                const d = drafts[q.id];
                const hasDraft = (d?.answer?.trim().length ?? 0) > 0;
                const isReady = d?.readiness === 'Interview Ready';

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50/70 text-slate-900'
                        : 'bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-1.5 text-slate-500 min-w-0">
                        <span
                          className={`font-mono font-semibold ${
                            isSelected ? 'text-indigo-700' : 'text-slate-400'
                          }`}
                        >
                          {String(q.number).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate font-medium">{q.competency}</span>
                      </div>
                      {isReady ? (
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                          aria-label="Interview Ready"
                        />
                      ) : hasDraft ? (
                        <FileText
                          className="h-3.5 w-3.5 shrink-0 text-amber-600"
                          aria-label="Draft saved"
                        />
                      ) : null}
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-snug line-clamp-2 ${
                        isSelected ? 'font-semibold text-slate-900' : 'font-normal text-slate-700'
                      }`}
                    >
                      {q.question}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Active Question Studio */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            {/* Top Question Meta & Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-indigo-700">
                  Scenario {String(activeQuestion.number).padStart(2, '0')} of{' '}
                  {INTERVIEW_QUESTIONS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{activeQuestion.competency}</span>
                <span aria-hidden="true">·</span>
                <span>{activeQuestion.difficulty}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  disabled={activeIndex === INTERVIEW_QUESTIONS.length - 1}
                  onClick={() =>
                    setActiveIndex((i) => Math.min(INTERVIEW_QUESTIONS.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Question Prompt */}
            <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
              “{activeQuestion.question}”
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              <span className="font-semibold text-slate-700">What the panel is evaluating:</span>{' '}
              {activeQuestion.interviewerLens}
            </p>

            {/* Draft Response Area */}
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="interview-draft-textarea"
                  className="text-xs font-semibold text-slate-800"
                >
                  Draft Your Executive Response (Auto-saved locally)
                </label>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono tabular-nums">
                  <span>{wordCount} words</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-slate-400" />
                    ~{estSeconds}s spoken
                  </span>
                </div>
              </div>

              <textarea
                id="interview-draft-textarea"
                rows={6}
                value={currentDraft.answer}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Outline your governance principle, stakeholder alignment, risk trade-off, and measurable outcome before revealing the executive framework..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
              />
            </div>

            {/* Readiness Controls & Reveal Toggle */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500">Prep Status:</span>
                <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {(['Not Started', 'Drafting', 'Interview Ready'] as InterviewReadiness[]).map(
                    (statusOpt) => {
                      const active = currentDraft.readiness === statusOpt;
                      return (
                        <button
                          key={statusOpt}
                          type="button"
                          onClick={() =>
                            onUpdateDraft(activeQuestion.id, { readiness: statusOpt })
                          }
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? statusOpt === 'Interview Ready'
                                ? 'bg-emerald-600 text-white shadow-xs'
                                : 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {statusOpt}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onUpdateDraft(activeQuestion.id, {
                    frameworkRevealed: !currentDraft.frameworkRevealed,
                  })
                }
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  currentDraft.frameworkRevealed
                    ? 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {currentDraft.frameworkRevealed ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Hide Executive Answer Framework
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Reveal Executive Answer Framework
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Revealed 4-Part Executive Answer Framework */}
          {currentDraft.frameworkRevealed && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-[11px] font-semibold text-indigo-700">
                    AVP / Senior Manager Calibration Model
                  </div>
                  <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                    Executive Answer Framework
                  </h3>
                </div>
                <StatusPill status="green" label="Board-Calibrated Structure" compact />
              </div>

              {/* (a) Governance Principle */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <Scale className="h-4 w-4 text-indigo-600" />
                  <span>(a) The Decision / Governance Principle</span>
                </div>
                <p className="mt-2 rounded-lg bg-slate-50 border border-slate-200/80 p-4 text-sm leading-relaxed text-slate-800">
                  {activeQuestion.framework.governancePrinciple}
                </p>
              </div>

              {/* (b) Key Corporate Jargon to Drop Naturally */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span>(b) Key Corporate Jargon to Drop Naturally</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Hover or click any term below when the Jargon Translator is ON to inspect exact
                  AVP phrasing.
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-slate-200/80 bg-white px-4 py-3 text-sm">
                  {activeQuestion.framework.keyJargonKeys.map((key, i) => {
                    const glossaryItem = GLOSSARY_BY_KEY[key];
                    if (!glossaryItem) return null;
                    return (
                      <span key={key} className="inline-flex items-center gap-3">
                        <GrcTerm termKey={key}>{glossaryItem.term}</GrcTerm>
                        {i < activeQuestion.framework.keyJargonKeys.length - 1 && (
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* (c) Concise STAR / Board-Level Response Structure */}
              <div>
                <h4 className="text-xs font-semibold text-slate-900">
                  (c) Concise STAR / Board-Level Response Structure
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                    <div className="font-mono text-[11px] font-semibold text-indigo-700">
                      01. Situation & Executive Framing
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {activeQuestion.framework.starStructure.framing}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                    <div className="font-mono text-[11px] font-semibold text-indigo-700">
                      02. Structured Governance Action
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {activeQuestion.framework.starStructure.governanceAction}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                    <div className="font-mono text-[11px] font-semibold text-indigo-700">
                      03. Executive Trade-Off & Escalation
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {activeQuestion.framework.starStructure.executiveTradeoff}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                    <div className="font-mono text-[11px] font-semibold text-emerald-700">
                      04. Measurable Business Outcome
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {activeQuestion.framework.starStructure.measurableOutcome}
                    </p>
                  </div>
                </div>
              </div>

              {/* (d) Red Flags Interviewers Watch For */}
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-rose-900">
                  <AlertOctagon className="h-4 w-4 text-rose-600 shrink-0" />
                  <span>(d) Red Flags Interviewers Watch For</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-rose-950/90">
                  {activeQuestion.framework.redFlags.map((flag) => (
                    <li key={flag} className="flex items-start gap-2">
                      <span className="font-mono text-rose-600 mt-0.5">×</span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
