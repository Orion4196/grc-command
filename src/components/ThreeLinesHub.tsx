import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  RotateCcw,
  Scale,
  Shield,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { DEFENSE_LINE_PROFILES, OWNERSHIP_SCENARIOS } from '../data/demoData';
import { DefenseLine } from '../types/grc';
import { GrcTerm } from '../context/JargonContext';
import { StatusPill } from './StatusPill';

interface ThreeLinesHubProps {
  sorterAnswers: Record<string, DefenseLine>;
  onSelectSorterAnswer: (scenarioId: string, line: DefenseLine) => void;
  onClearSorter: () => void;
}

const LINE_ACCENT: Record<
  DefenseLine,
  { badge: string; activeRing: string; tag: string; iconBg: string }
> = {
  '1LoD': {
    badge: 'text-sky-800 bg-sky-50 border-sky-200',
    activeRing: 'border-sky-600 ring-1 ring-sky-600 bg-sky-50/30',
    tag: 'Business & IT Control Owners',
    iconBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  '2LoD': {
    badge: 'text-indigo-800 bg-indigo-50 border-indigo-200',
    activeRing: 'border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50/30',
    tag: 'Enterprise GRC / Risk & Compliance',
    iconBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  '3LoD': {
    badge: 'text-slate-800 bg-slate-100 border-slate-300',
    activeRing: 'border-slate-800 ring-1 ring-slate-800 bg-slate-50',
    tag: 'Internal Audit',
    iconBg: 'bg-slate-100 text-slate-800 border-slate-300',
  },
};

export function ThreeLinesHub({
  sorterAnswers,
  onSelectSorterAnswer,
  onClearSorter,
}: ThreeLinesHubProps) {
  const [selectedLine, setSelectedLine] = useState<DefenseLine>('2LoD');

  const activeProfile =
    DEFENSE_LINE_PROFILES.find((p) => p.id === selectedLine) ?? DEFENSE_LINE_PROFILES[1];

  const answeredCount = Object.keys(sorterAnswers).length;
  const correctCount = OWNERSHIP_SCENARIOS.filter(
    (s) => sorterAnswers[s.id] === s.correctLine
  ).length;

  return (
    <div className="space-y-8">
      {/* Page Intro */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Three Lines of Defense & Governance Hub
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Master enterprise accountability under the{' '}
            <GrcTerm termKey="3lod">3LoD model</GrcTerm>. Inspect reporting lines,{' '}
            <GrcTerm termKey="effective_challenge">Effective Challenge</GrcTerm> boundaries, and
            practice assigning real FinTech scenarios without blurring independence.
          </p>
        </div>
        <div className="text-xs text-slate-500 flex items-center gap-2 shrink-0">
          <span>Meridian FinTech Holdings</span>
          <span aria-hidden="true">·</span>
          <span>Board Governance Blueprint</span>
        </div>
      </div>

      {/* Interactive 3LoD Architecture Diagram */}
      <section aria-labelledby="3lod-diagram-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="3lod-diagram-heading" className="text-base font-semibold text-slate-900">
              Interactive Enterprise Governance Architecture
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select any Line of Defense below to inspect its{' '}
              <GrcTerm termKey="charter">Charter</GrcTerm> mandate, deliverables, and independence
              boundaries.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 bg-slate-400 inline-block" />
              Direct Reporting
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-indigo-500 inline-block" />
              Independent / Functional Line
            </span>
          </div>
        </div>

        {/* Visual Hierarchy Canvas */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          {/* Tier 0: Governing Body (Board) */}
          <div className="mx-auto max-w-3xl rounded-lg border border-slate-800 bg-slate-900 px-5 py-3.5 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Scale className="h-4 w-4 text-indigo-300 shrink-0" />
                <span className="text-sm font-semibold">
                  Board of Directors — Audit Committee & Risk Committee
                </span>
              </div>
              <span className="text-xs text-slate-300">
                Sets <span className="text-white font-medium">Risk Appetite</span> & Governance Charter
              </span>
            </div>
          </div>

          {/* Architectural Connector SVG */}
          <div className="mx-auto max-w-4xl py-1" aria-hidden="true">
            <svg
              viewBox="0 0 800 64"
              className="w-full h-14 overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Center Executive stem from Board */}
              <line x1="400" y1="0" x2="400" y2="28" stroke="#94A3B8" strokeWidth="1.5" />
              {/* Horizontal distribution bar */}
              <line x1="133" y1="28" x2="667" y2="28" stroke="#CBD5E1" strokeWidth="1.5" />
              {/* Drop to 1LoD */}
              <line x1="133" y1="28" x2="133" y2="62" stroke="#0284C7" strokeWidth="1.75" />
              <polygon points="129,57 137,57 133,64" fill="#0284C7" />
              {/* Drop to 2LoD */}
              <line x1="400" y1="28" x2="400" y2="62" stroke="#4F46E5" strokeWidth="1.75" />
              <polygon points="396,57 404,57 400,64" fill="#4F46E5" />
              {/* Independent Functional line straight from Board to 3LoD */}
              <path
                d="M 590 0 L 590 14 L 667 14 L 667 62"
                stroke="#4F46E5"
                strokeWidth="1.75"
                strokeDasharray="5 4"
              />
              <polygon points="663,57 671,57 667,64" fill="#4F46E5" />
              {/* Label for 3LoD functional line */}
              <text
                x="676"
                y="22"
                fill="#4338CA"
                fontSize="10"
                fontWeight="600"
                fontFamily="Public Sans, sans-serif"
              >
                Functional Independence
              </text>
              {/* Label for Executive Management */}
              <rect
                x="295"
                y="17"
                width="210"
                height="22"
                rx="4"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text
                x="400"
                y="31"
                textAnchor="middle"
                fill="#334155"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Public Sans, sans-serif"
              >
                CEO & Executive Risk Committee
              </text>
            </svg>
          </div>

          {/* 3 Interactive Lines of Defense */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {DEFENSE_LINE_PROFILES.map((line) => {
              const isSelected = selectedLine === line.id;
              const accent = LINE_ACCENT[line.id];
              const Icon =
                line.id === '1LoD'
                  ? Building2
                  : line.id === '2LoD'
                    ? Shield
                    : ShieldCheck;

              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => setSelectedLine(line.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? accent.activeRing
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg border ${accent.iconBg}`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <div className="font-mono text-xs font-semibold text-slate-500">
                            {line.id}
                          </div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            {line.subtitle}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                      {line.shortRole}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs">
                    <span className="text-slate-500 truncate pr-2">
                      {line.id === '1LoD'
                        ? 'Risk & Control Owner'
                        : line.id === '2LoD'
                          ? 'Policy & Challenge'
                          : 'Independent Assurance'}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
                        isSelected
                          ? 'text-indigo-700'
                          : 'text-slate-500 group-hover:text-slate-900'
                      }`}
                    >
                      {isSelected ? 'Viewing' : 'Inspect'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Lateral Interaction Flow Bar */}
          <div className="mt-4 grid grid-cols-1 gap-2 rounded-lg bg-slate-50 border border-slate-200/80 px-4 py-3 text-xs text-slate-600 md:grid-cols-3">
            <div>
              <span className="font-semibold text-slate-800">1LoD → 2LoD:</span> Submits{' '}
              <GrcTerm termKey="policy_exception">Policy Exceptions</GrcTerm>, evidence telemetry &{' '}
              <GrcTerm termKey="map">MAP</GrcTerm> milestones
            </div>
            <div>
              <span className="font-semibold text-slate-800">2LoD → 1LoD:</span> Sets{' '}
              <GrcTerm termKey="risk_appetite">Risk Appetite</GrcTerm>, monitors{' '}
              <GrcTerm termKey="kri">KRIs</GrcTerm>, executes{' '}
              <GrcTerm termKey="effective_challenge">Effective Challenge</GrcTerm>
            </div>
            <div>
              <span className="font-semibold text-slate-800">3LoD → Board:</span> Independent{' '}
              <GrcTerm termKey="tod_toe">ToD / ToE</GrcTerm> validation of both 1LoD & 2LoD
            </div>
          </div>
        </div>

        {/* Active Line Deep-Dive Panel */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-indigo-700">{activeProfile.id}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProfile.reportingLine}</span>
              </div>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">
                {activeProfile.title} — {activeProfile.subtitle}
              </h3>
            </div>
            <div className="text-xs text-slate-500">
              Typical Stakeholders:{' '}
              <span className="font-medium text-slate-700">
                {activeProfile.exampleRoles.slice(0, 2).join(', ')}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h4 className="text-xs font-semibold text-slate-900">Executive Mandate</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeProfile.mandate}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-900">
                  Core Operational Responsibilities
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeProfile.coreResponsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                <h4 className="text-xs font-semibold text-slate-900">
                  Key Governance Deliverables
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs text-slate-700">
                  {activeProfile.deliverables.map((deliv) => (
                    <li key={deliv} className="flex items-start gap-2">
                      <span className="font-mono text-indigo-600 mt-0.5">→</span>
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3.5 border-t border-slate-200 pt-3 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Roles in this Line:</span>{' '}
                  {activeProfile.exampleRoles.join(' · ')}
                </div>
              </div>

              <div className="rounded-lg bg-amber-50/70 border border-amber-200 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                  <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" />
                  <span>Independence Boundary (AVP Interview Rule)</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-amber-950/90">
                  {activeProfile.boundaryWarning}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive "Who Owns This?" Mini-Sorter */}
      <section aria-labelledby="who-owns-heading" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="who-owns-heading" className="text-base font-semibold text-slate-900">
              Interactive “Who Owns This?” Mini-Sorter
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Assign each corporate scenario to the accountable Line of Defense (
              <GrcTerm termKey="raci">RACI</GrcTerm> ownership) for instant feedback and interview
              pitfall warnings.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-xs text-slate-600 tabular-nums">
              Verified:{' '}
              <span className="font-mono font-semibold text-slate-900">
                {correctCount} / {OWNERSHIP_SCENARIOS.length}
              </span>
              <span className="text-slate-400 mx-1.5">·</span>
              Answered:{' '}
              <span className="font-mono font-medium text-slate-700">
                {answeredCount} / {OWNERSHIP_SCENARIOS.length}
              </span>
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={onClearSorter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear Answers
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
          {OWNERSHIP_SCENARIOS.map((item, idx) => {
            const picked = sorterAnswers[item.id];
            const isCorrect = picked === item.correctLine;

            return (
              <div key={item.id} className="p-5 transition-colors hover:bg-slate-50/40">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-400">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Corporate Accountability Scenario</span>
                      {picked && (
                        <>
                          <span aria-hidden="true">·</span>
                          <StatusPill
                            status={isCorrect ? 'green' : 'red'}
                            label={
                              isCorrect
                                ? `Correct (${item.correctLine})`
                                : `Owned by ${item.correctLine}`
                            }
                            compact
                          />
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-slate-900 leading-snug">
                      {item.scenario}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">{item.context}</p>
                  </div>

                  {/* Interactive 1LoD / 2LoD / 3LoD selector */}
                  <div
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 p-1 self-start shrink-0"
                    role="group"
                    aria-label={`Assign scenario ${idx + 1} to Line of Defense`}
                  >
                    {(['1LoD', '2LoD', '3LoD'] as DefenseLine[]).map((lineOption) => {
                      const active = picked === lineOption;
                      let btnClasses =
                        'text-slate-600 hover:text-slate-900 hover:bg-white/70';

                      if (active && isCorrect) {
                        btnClasses = 'bg-emerald-600 text-white shadow-sm';
                      } else if (active && !isCorrect) {
                        btnClasses = 'bg-rose-600 text-white shadow-sm';
                      }

                      return (
                        <button
                          key={lineOption}
                          type="button"
                          onClick={() => onSelectSorterAnswer(item.id, lineOption)}
                          className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${btnClasses}`}
                        >
                          {lineOption}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Instant Feedback Panel */}
                {picked && (
                  <div
                    className={`mt-4 rounded-lg border p-3.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                        : 'border-rose-200 bg-rose-50/60 text-rose-950'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      )}
                      <div className="space-y-1.5">
                        <p>
                          <span className="font-semibold">
                            {isCorrect
                              ? `Spot on — ${item.correctLine} accountability: `
                              : `Not quite (${picked} selected). Correct owner is ${item.correctLine}: `}
                          </span>
                          {item.explanation}
                        </p>
                        <p className="text-[11px] opacity-90">
                          <span className="font-semibold">Interview Trap to Avoid:</span>{' '}
                          {item.interviewTrap}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
