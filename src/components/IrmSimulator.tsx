import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FileWarning,
  RotateCcw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ControlRecord,
  ExceptionDecisionStatus,
  ExceptionIssueRecord,
  GovernanceLogEntry,
  IrmSubView,
  RagStatus,
  TestOutcome,
} from '../types/grc';
import { GrcTerm } from '../context/JargonContext';
import { StatusPill } from './StatusPill';

interface IrmSimulatorProps {
  subView: IrmSubView;
  onChangeSubView: (view: IrmSubView) => void;
  controls: ControlRecord[];
  exceptions: ExceptionIssueRecord[];
  unpatchedAssetPctBase: number;
  governanceLog: GovernanceLogEntry[];
  onUpdateControlTest: (controlId: string, field: 'tod' | 'toe', outcome: TestOutcome) => void;
  onDecideException: (
    exceptionId: string,
    decision: ExceptionDecisionStatus,
    actionLabel: string,
    rationale: string
  ) => void;
  onAdjustUnpatchedBase: (nextPct: number) => void;
}

export function getControlRag(control: ControlRecord): { status: RagStatus; label: string } {
  if (control.tod === 'Deficient' || control.toe === 'Deficient') {
    return { status: 'red', label: 'Deficient' };
  }
  if (control.tod === 'Needs Attention' || control.toe === 'Needs Attention') {
    return { status: 'amber', label: 'Needs Attention' };
  }
  return { status: 'green', label: 'Effective' };
}

function outcomeToRag(outcome: TestOutcome): RagStatus {
  if (outcome === 'Effective') return 'green';
  if (outcome === 'Needs Attention') return 'amber';
  return 'red';
}

export function IrmSimulator({
  subView,
  onChangeSubView,
  controls,
  exceptions,
  unpatchedAssetPctBase,
  governanceLog,
  onUpdateControlTest,
  onDecideException,
  onAdjustUnpatchedBase,
}: IrmSimulatorProps) {
  const [controlSearch, setControlSearch] = useState('');
  const [entityFilter, setEntityFilter] = useState<string>('All');
  const [expandedControlId, setExpandedControlId] = useState<string | null>('CTL-CDL-012');
  const [exceptionFilter, setExceptionFilter] = useState<'All' | 'Pending Review' | 'Actioned'>(
    'All'
  );

  // Live Computed Executive Metrics (KRI & KCI)
  const metrics = useMemo(() => {
    const effectiveControls = controls.filter(
      (c) => c.tod === 'Effective' && c.toe === 'Effective'
    ).length;
    const controlEffectivenessRate =
      controls.length > 0 ? Math.round((effectiveControls / controls.length) * 100) : 0;

    // Critical Issue Aging > 90 Days (counts Critical items aged > 90 not yet Rejected/Resolved or Escalated)
    const criticalAgingCount = exceptions.filter(
      (e) =>
        e.severity === 'Critical' &&
        e.agingDays > 90 &&
        e.status !== 'Rejected — CAPA Required' &&
        e.status !== 'Escalated to Risk Committee'
    ).length;

    // Overdue Policy Exceptions (Pending or Approved without clearing overdue status)
    const overdueExceptionsCount = exceptions.filter(
      (e) =>
        e.type === 'Policy Exception' &&
        e.isOverdue &&
        e.status === 'Pending Review'
    ).length;

    // Unpatched High-Risk Assets % dynamically adjusts when unpatched-related exceptions are rejected (forces immediate CAPA patch) or approved
    const unpatchedResolvedDelta = exceptions
      .filter((e) => e.isUnpatchedAssetRelated)
      .reduce((acc, item) => {
        if (item.status === 'Rejected — CAPA Required') return acc - 1.4;
        if (item.status === 'Escalated to Risk Committee') return acc - 0.6;
        if (item.status === 'Time-Bound Approved') return acc + 0.3;
        return acc;
      }, 0);

    const unpatchedAssetsPct = Number(
      Math.max(0.4, Math.min(12, unpatchedAssetPctBase + unpatchedResolvedDelta)).toFixed(1)
    );

    const agingRag: RagStatus =
      criticalAgingCount === 0 ? 'green' : criticalAgingCount <= 1 ? 'amber' : 'red';
    const unpatchedRag: RagStatus =
      unpatchedAssetsPct <= 2.0 ? 'green' : unpatchedAssetsPct <= 5.0 ? 'amber' : 'red';
    const overdueRag: RagStatus =
      overdueExceptionsCount === 0 ? 'green' : overdueExceptionsCount === 1 ? 'amber' : 'red';
    const controlRag: RagStatus =
      controlEffectivenessRate >= 85
        ? 'green'
        : controlEffectivenessRate >= 65
          ? 'amber'
          : 'red';

    const redBreaches = [agingRag, unpatchedRag, overdueRag, controlRag].filter(
      (r) => r === 'red'
    ).length;
    const amberWatches = [agingRag, unpatchedRag, overdueRag, controlRag].filter(
      (r) => r === 'amber'
    ).length;

    const posture: { status: RagStatus; label: string; summary: string } =
      redBreaches >= 2
        ? {
            status: 'red',
            label: 'Breach Escalation',
            summary: `${redBreaches} KRIs/KCIs exceed Board Risk Appetite tolerance.`,
          }
        : redBreaches === 1 || amberWatches >= 2
          ? {
              status: 'amber',
              label: 'Elevated Watch',
              summary: 'Risk posture sits inside Tolerance watchband; active 2LoD challenge required.',
            }
          : {
              status: 'green',
              label: 'Within Appetite',
              summary: 'Residual risk and control health are operating within Board Risk Appetite.',
            };

    const pendingReviewCount = exceptions.filter((e) => e.status === 'Pending Review').length;
    const escalatedCount = exceptions.filter(
      (e) => e.status === 'Escalated to Risk Committee'
    ).length;

    return {
      effectiveControls,
      controlEffectivenessRate,
      criticalAgingCount,
      overdueExceptionsCount,
      unpatchedAssetsPct,
      agingRag,
      unpatchedRag,
      overdueRag,
      controlRag,
      redBreaches,
      posture,
      pendingReviewCount,
      escalatedCount,
    };
  }, [controls, exceptions, unpatchedAssetPctBase]);

  const entities = useMemo(
    () => ['All', ...Array.from(new Set(controls.map((c) => c.entity)))],
    [controls]
  );

  const filteredControls = useMemo(() => {
    const q = controlSearch.trim().toLowerCase();
    return controls.filter((c) => {
      if (entityFilter !== 'All' && c.entity !== entityFilter) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.entity.toLowerCase().includes(q) ||
        c.authorityDoc.toLowerCase().includes(q) ||
        c.owner.toLowerCase().includes(q)
      );
    });
  }, [controls, controlSearch, entityFilter]);

  const filteredExceptions = useMemo(() => {
    return exceptions.filter((e) => {
      if (exceptionFilter === 'Pending Review') return e.status === 'Pending Review';
      if (exceptionFilter === 'Actioned') return e.status !== 'Pending Review';
      return true;
    });
  }, [exceptions, exceptionFilter]);

  // Entity Risk Aggregation summary for Dashboard sub-view
  const entityAggregation = useMemo(() => {
    const uniqueEntities = Array.from(new Set(controls.map((c) => c.entity)));
    return uniqueEntities.map((entityName) => {
      const entityControls = controls.filter((c) => c.entity === entityName);
      const entityExceptions = exceptions.filter((e) => e.entity === entityName);
      const tier = entityControls[0]?.entityTier ?? 'Tier 2 Core';
      const inherentRisk = tier === 'Tier 1 Critical' ? 'Critical' : 'High';
      const hasDeficientControl = entityControls.some(
        (c) => c.tod === 'Deficient' || c.toe === 'Deficient'
      );
      const openHighCritical = entityExceptions.filter(
        (e) =>
          (e.severity === 'Critical' || e.severity === 'High') &&
          e.status !== 'Rejected — CAPA Required'
      ).length;

      let residualStatus: RagStatus = 'green';
      let residualLabel = 'Low / Moderate';
      if (hasDeficientControl || openHighCritical >= 1) {
        residualStatus = hasDeficientControl && openHighCritical >= 1 ? 'red' : 'amber';
        residualLabel = residualStatus === 'red' ? 'High (Outside Appetite)' : 'Elevated';
      }

      return {
        entityName,
        tier,
        inherentRisk,
        controlStatus: entityControls[0] ? getControlRag(entityControls[0]) : { status: 'green' as RagStatus, label: 'Effective' },
        activeExceptions: entityExceptions.filter((e) => e.status === 'Pending Review').length,
        escalatedExceptions: entityExceptions.filter(
          (e) => e.status === 'Escalated to Risk Committee'
        ).length,
        residualStatus,
        residualLabel,
      };
    });
  }, [controls, exceptions]);

  return (
    <div className="space-y-6">
      {/* Header & Live Enterprise Posture Strip */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            IRM Operations Simulator
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Operate a live ServiceNow IRM / Archer workspace for{' '}
            <span className="font-medium text-slate-800">Meridian FinTech Holdings</span>. Modify{' '}
            <GrcTerm termKey="tod_toe">ToD / ToE</GrcTerm> assurance outcomes or adjudicate{' '}
            <GrcTerm termKey="policy_exception">Policy Exceptions</GrcTerm> to see{' '}
            <GrcTerm termKey="kri">KRIs</GrcTerm>, <GrcTerm termKey="kci">KCIs</GrcTerm>, and
            Enterprise Risk Posture recalculate immediately.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500">Enterprise Posture:</span>
          <StatusPill status={metrics.posture.status} label={metrics.posture.label} />
        </div>
      </div>

      {/* Compact Executive Posture Telemetry Bar (4-Column Grid) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Enterprise Risk Posture</div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <StatusPill status={metrics.posture.status} label={metrics.posture.label} />
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {metrics.redBreaches} Red
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 leading-snug">{metrics.posture.summary}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Control Effectiveness (<GrcTerm termKey="kci">KCI</GrcTerm>)</span>
            <StatusPill
              status={metrics.controlRag}
              label={metrics.controlRag === 'green' ? 'Target ≥85%' : 'Below Target'}
              compact
            />
          </div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {metrics.controlEffectivenessRate}%
          </div>
          <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
            {metrics.effectiveControls} of {controls.length} controls passing both ToD & ToE
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Pending 2LoD Triage</span>
            <span className="font-mono text-[11px] text-indigo-700 tabular-nums">
              {metrics.escalatedCount} Escalated
            </span>
          </div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {metrics.pendingReviewCount}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Open Policy Exceptions & Audit Issues awaiting decision
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Critical Aging &gt; 90d (<GrcTerm termKey="kri">KRI</GrcTerm>)</span>
            <StatusPill
              status={metrics.agingRag}
              label={metrics.agingRag === 'green' ? 'Within Appetite' : 'Breached'}
              compact
            />
          </div>
          <div className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {metrics.criticalAgingCount}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Board Appetite threshold: 0 Critical issues aged &gt; 90 days
          </p>
        </div>
      </div>

      {/* Sub-View Segmented Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1"
          role="tablist"
          aria-label="IRM Simulator views"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'controls'}
            onClick={() => onChangeSubView('controls')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'controls'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Control Assurance ({controls.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'exceptions'}
            onClick={() => onChangeSubView('exceptions')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'exceptions'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileWarning className="h-3.5 w-3.5" />
            Risk Exceptions & Issues ({metrics.pendingReviewCount} pending)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'metrics'}
            onClick={() => onChangeSubView('metrics')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'metrics'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            KRI vs. KCI Dashboard
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: CONTROL ASSURANCE */}
      {subView === 'controls' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={controlSearch}
                onChange={(e) => setControlSearch(e.target.value)}
                placeholder="Search control ID, entity, authority document, or owner..."
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
              <label htmlFor="entity-filter" className="text-xs text-slate-600">
                Entity:
              </label>
              <select
                id="entity-filter"
                value={entityFilter}
                onChange={(e) => setEntityFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:outline-none"
              >
                {entities.map((ent) => (
                  <option key={ent} value={ent}>
                    {ent}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-600">
                    <th className="py-3 pl-5 pr-3">Control & Entity</th>
                    <th className="py-3 px-3">
                      <GrcTerm termKey="authority_documents">Authority Doc</GrcTerm>
                    </th>
                    <th className="py-3 px-3">1LoD Control Owner</th>
                    <th className="py-3 px-3">
                      <GrcTerm termKey="tod_toe">Test of Design (ToD)</GrcTerm>
                    </th>
                    <th className="py-3 px-3">
                      <GrcTerm termKey="tod_toe">Operating Eff. (ToE)</GrcTerm>
                    </th>
                    <th className="py-3 pl-3 pr-5 text-right">Control Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {filteredControls.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-slate-500">
                        No controls match your filter.{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setControlSearch('');
                            setEntityFilter('All');
                          }}
                          className="font-medium text-indigo-700 hover:underline"
                        >
                          Reset filters
                        </button>
                      </td>
                    </tr>
                  ) : (
                    filteredControls.map((ctrl) => {
                      const rag = getControlRag(ctrl);
                      const isExpanded = expandedControlId === ctrl.id;

                      return (
                        <FragmentRow
                          key={ctrl.id}
                          ctrl={ctrl}
                          rag={rag}
                          isExpanded={isExpanded}
                          onToggleExpand={() =>
                            setExpandedControlId(isExpanded ? null : ctrl.id)
                          }
                          onUpdateControlTest={onUpdateControlTest}
                        />
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-2.5 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
              <span>
                Tip: Change any ToD or ToE dropdown above to simulate an audit finding or
                remediation and watch the KCI Control Effectiveness Rate recalculate live.
              </span>
              <span className="font-mono tabular-nums">
                Showing {filteredControls.length} of {controls.length} controls
              </span>
            </div>
          </div>
        </section>
      )}

      {/* SUB-VIEW 2: RISK EXCEPTIONS & ISSUES */}
      {subView === 'exceptions' && (
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {(['All', 'Pending Review', 'Actioned'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setExceptionFilter(tab)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      exceptionFilter === tab
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500">
                Inspect <GrcTerm termKey="issue_aging">Issue Aging</GrcTerm> &{' '}
                <GrcTerm termKey="compensating_control">Compensating Controls</GrcTerm> before
                adjudicating
              </span>
            </div>

            <div className="space-y-3">
              {filteredExceptions.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
                  <p className="text-sm font-medium text-slate-800">
                    No records in this filter bucket.
                  </p>
                  <button
                    type="button"
                    onClick={() => setExceptionFilter('All')}
                    className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    View All Exceptions & Issues
                  </button>
                </div>
              ) : (
                filteredExceptions.map((item) => {
                  const agingStatus: RagStatus =
                    item.agingDays > 90 ? 'red' : item.agingDays >= 60 ? 'amber' : 'green';
                  const decisionStatusRag: RagStatus =
                    item.status === 'Pending Review'
                      ? item.severity === 'Critical'
                        ? 'red'
                        : 'amber'
                      : item.status === 'Time-Bound Approved'
                        ? 'amber'
                        : item.status === 'Escalated to Risk Committee'
                          ? 'red'
                          : 'green';

                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 bg-white p-5 transition-colors"
                    >
                      {/* Record Metadata Row (clean text with middot separators) */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-slate-800">{item.id}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700">{item.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.entity}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${
                              item.severity === 'Critical'
                                ? 'text-rose-700'
                                : item.severity === 'High'
                                  ? 'text-amber-700'
                                  : 'text-slate-700'
                            }`}
                          >
                            {item.severity} Severity
                          </span>
                        </div>
                        <StatusPill status={decisionStatusRag} label={item.status} compact />
                      </div>

                      <h3 className="mt-2 text-sm font-semibold text-slate-900">{item.title}</h3>

                      {/* Key Dates & Aging */}
                      <div className="mt-3 grid grid-cols-1 gap-3 border-y border-slate-100 py-3 text-xs sm:grid-cols-3">
                        <div>
                          <div className="text-[11px] text-slate-500">1LoD Risk Owner</div>
                          <div className="mt-0.5 font-medium text-slate-800">{item.owner}</div>
                        </div>
                        <div>
                          <div className="text-[11px] text-slate-500">
                            <GrcTerm termKey="issue_aging">Issue Aging</GrcTerm>
                          </div>
                          <div className="mt-0.5 flex items-center gap-2">
                            <span
                              className={`font-mono font-semibold tabular-nums ${
                                agingStatus === 'red'
                                  ? 'text-rose-700'
                                  : agingStatus === 'amber'
                                    ? 'text-amber-700'
                                    : 'text-emerald-700'
                              }`}
                            >
                              {item.agingDays} days open
                            </span>
                            {item.agingDays > 90 && (
                              <span className="text-[11px] font-medium text-rose-700">
                                (&gt;90d breach)
                              </span>
                            )}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] text-slate-500">Target / Expiry Date</div>
                          <div className="mt-0.5 font-mono text-slate-800 tabular-nums">
                            {item.expiryDate}{' '}
                            {item.isOverdue && (
                              <span className="font-sans text-[11px] font-semibold text-rose-700">
                                (Overdue)
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Compensating Control & Justification */}
                      <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
                        <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                          <div className="font-semibold text-slate-800">
                            Proposed <GrcTerm termKey="compensating_control">Compensating Control</GrcTerm>
                          </div>
                          <p className="mt-1 text-slate-600 leading-relaxed">
                            {item.compensatingControl}
                          </p>
                        </div>
                        <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3">
                          <div className="font-semibold text-slate-800">
                            1LoD Business Justification
                          </div>
                          <p className="mt-1 text-slate-600 leading-relaxed">
                            {item.businessJustification}
                          </p>
                        </div>
                      </div>

                      {/* Decision Note if already actioned */}
                      {item.decisionNote && (
                        <div className="mt-3 rounded-lg border border-indigo-200/80 bg-indigo-50/50 px-3.5 py-2.5 text-xs text-indigo-950">
                          <span className="font-semibold">2LoD Governance Record:</span>{' '}
                          {item.decisionNote}{' '}
                          {item.decisionTimestamp && (
                            <span className="text-indigo-700/80 font-mono text-[11px]">
                              ({item.decisionTimestamp})
                            </span>
                          )}
                        </div>
                      )}

                      {/* Governance Action Buttons */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onDecideException(
                                item.id,
                                'Time-Bound Approved',
                                'Approved Time-Bound Exception (90d)',
                                item.severity === 'Critical'
                                  ? 'Caution: Critical risk approved at AVP level — ensure CRO co-signature and monthly compensating control testing.'
                                  : 'Granted 90-day time-bound exception with mandatory compensating control validation and automated expiry escalation.'
                              )
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              item.status === 'Time-Bound Approved'
                                ? 'border-amber-600 bg-amber-600 text-white'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-amber-50 hover:border-amber-300 hover:text-amber-900'
                            }`}
                          >
                            Approve Time-Bound Exception
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onDecideException(
                                item.id,
                                'Escalated to Risk Committee',
                                'Escalated to Executive Risk Committee',
                                'Residual exposure exceeds AVP delegated authority under Governance Charter; placed on Risk Committee docket for CRO & BU Head formal risk acceptance.'
                              )
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              item.status === 'Escalated to Risk Committee'
                                ? 'border-indigo-700 bg-indigo-700 text-white'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-900'
                            }`}
                          >
                            Escalate to Risk Committee
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onDecideException(
                                item.id,
                                'Rejected — CAPA Required',
                                'Rejected — Mandatory 1LoD CAPA',
                                'Compensating control insufficient for residual risk appetite. Exception rejected; 1LoD must execute immediate CAPA remediation with 14-day milestone tracking.'
                              )
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              item.status === 'Rejected — CAPA Required'
                                ? 'border-emerald-700 bg-emerald-700 text-white'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-rose-50 hover:border-rose-300 hover:text-rose-900'
                            }`}
                          >
                            Reject
                          </button>
                        </div>

                        {item.status !== 'Pending Review' && (
                          <button
                            type="button"
                            onClick={() =>
                              onDecideException(
                                item.id,
                                'Pending Review',
                                'Reopened for 2LoD Review',
                                'Record returned to Pending Review queue for re-evaluation.'
                              )
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" />
                            Reopen
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Rail: Delegated Authority Guide + Governance Audit Trail */}
          <aside className="xl:col-span-4 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-slate-900">
                AVP Delegated Authority Matrix
              </h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Per the Meridian Risk Committee <GrcTerm termKey="charter">Charter</GrcTerm>, use
                these thresholds when adjudicating open items:
              </p>
              <dl className="mt-4 divide-y divide-slate-100 text-xs">
                <div className="py-2.5 flex items-start justify-between gap-3">
                  <dt className="font-medium text-slate-800">Medium Severity</dt>
                  <dd className="text-right text-slate-600">
                    AVP may approve time-bound (≤90d) with compensating control
                  </dd>
                </div>
                <div className="py-2.5 flex items-start justify-between gap-3">
                  <dt className="font-medium text-amber-800">High Severity</dt>
                  <dd className="text-right text-slate-600">
                    Requires VP Business Owner + CRO / Risk Committee co-sign
                  </dd>
                </div>
                <div className="py-2.5 flex items-start justify-between gap-3">
                  <dt className="font-medium text-rose-800">Critical / Aged &gt;90d</dt>
                  <dd className="text-right text-slate-600">
                    Mandatory Risk Committee escalation or Rejection + <GrcTerm termKey="capa">CAPA</GrcTerm>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Live Governance Decision Log
                </h3>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {governanceLog.length} events
                </span>
              </div>
              <div className="mt-3 divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
                {governanceLog.map((entry) => (
                  <div key={entry.id} className="py-3 first:pt-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono font-semibold text-indigo-700">
                        {entry.recordId}
                      </span>
                      <span className="font-mono text-slate-400">{entry.timestamp}</span>
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-slate-800">
                      {entry.action}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                      {entry.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      )}

      {/* SUB-VIEW 3: KRI VS KCI DASHBOARD */}
      {subView === 'metrics' && (
        <section className="space-y-6">
          {/* KRI vs KCI Executive Distinction Strip */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                <ShieldAlert className="h-4 w-4 text-rose-600" />
                <span>
                  <GrcTerm termKey="kri">Key Risk Indicators (KRIs)</GrcTerm> — Risk Exposure Radar
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Forward-looking signals measuring whether external threats, vulnerability backlogs,
                or aged issues are pushing the enterprise past Board{' '}
                <GrcTerm termKey="risk_appetite">Risk Appetite</GrcTerm>.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                <span>
                  <GrcTerm termKey="kci">Key Control Indicators (KCIs)</GrcTerm> — Control Health Signal
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Operational metrics tracking whether preventive and detective safeguards remain
                effective in design (<GrcTerm termKey="tod_toe">ToD</GrcTerm>) and operation (
                <GrcTerm termKey="tod_toe">ToE</GrcTerm>) before a loss event materializes.
              </p>
            </div>
          </div>

          {/* 4 Live Executive Metrics with Red/Amber/Green Risk Appetite Thresholds */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Metric 1: Critical Issue Aging > 90 Days */}
            <ExecutiveMetricCard
              type="KRI"
              title="Critical Issue Aging > 90 Days"
              value={`${metrics.criticalAgingCount}`}
              unit="open critical issues"
              status={metrics.agingRag}
              statusLabel={
                metrics.agingRag === 'green'
                  ? 'Within Appetite'
                  : metrics.agingRag === 'amber'
                    ? 'Tolerance Watch'
                    : 'Appetite Breached'
              }
              thresholds={{ green: '0 issues', amber: '1 issue', red: '≥ 2 issues' }}
              progressPct={Math.min(100, (metrics.criticalAgingCount / 3) * 100)}
              triggerText="Trigger: Any Critical finding >90 days requires immediate Risk Committee escalation and CRO memo."
            />

            {/* Metric 2: Unpatched High-Risk Assets */}
            <ExecutiveMetricCard
              type="KRI"
              title="Unpatched High-Risk Assets (>14d SLA)"
              value={`${metrics.unpatchedAssetsPct}%`}
              unit="of Tier-1 estate"
              status={metrics.unpatchedRag}
              statusLabel={
                metrics.unpatchedRag === 'green'
                  ? 'Within Appetite'
                  : metrics.unpatchedRag === 'amber'
                    ? 'Elevated Exposure'
                    : 'Appetite Breached'
              }
              thresholds={{ green: '≤ 2.0%', amber: '2.1% – 5.0%', red: '> 5.0%' }}
              progressPct={Math.min(100, (metrics.unpatchedAssetsPct / 8) * 100)}
              triggerText="Trigger: >5.0% activates emergency weekend patch window and suspends non-critical feature releases."
              extraControl={
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                  <span className="text-[11px] text-slate-500">Simulate telemetry:</span>
                  <button
                    type="button"
                    onClick={() => onAdjustUnpatchedBase(Math.max(1.2, unpatchedAssetPctBase - 2.0))}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-800 transition-colors cursor-pointer"
                  >
                    Run Patch Sprint (-2.0%)
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdjustUnpatchedBase(Math.min(9.5, unpatchedAssetPctBase + 2.2))}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-800 transition-colors cursor-pointer"
                  >
                    Zero-Day Spike (+2.2%)
                  </button>
                </div>
              }
            />

            {/* Metric 3: Overdue Policy Exceptions */}
            <ExecutiveMetricCard
              type="KRI"
              title="Overdue Policy Exceptions (Pending)"
              value={`${metrics.overdueExceptionsCount}`}
              unit="expired / untriaged"
              status={metrics.overdueRag}
              statusLabel={
                metrics.overdueRag === 'green'
                  ? 'Zero Overdue'
                  : metrics.overdueRag === 'amber'
                    ? 'Action Needed'
                    : 'Governance Breach'
              }
              thresholds={{ green: '0 overdue', amber: '1 overdue', red: '≥ 2 overdue' }}
              progressPct={Math.min(100, (metrics.overdueExceptionsCount / 3) * 100)}
              triggerText="Trigger: Expired exceptions convert automatically to Audit Issues if not re-approved or remediated."
            />

            {/* Metric 4: Control Effectiveness Rate */}
            <ExecutiveMetricCard
              type="KCI"
              title="Enterprise Control Effectiveness Rate"
              value={`${metrics.controlEffectivenessRate}%`}
              unit={`${metrics.effectiveControls}/${controls.length} controls effective`}
              status={metrics.controlRag}
              statusLabel={
                metrics.controlRag === 'green'
                  ? 'Nominal Health'
                  : metrics.controlRag === 'amber'
                    ? 'Degrading'
                    : 'Systemic Deficiency'
              }
              thresholds={{ green: '≥ 85%', amber: '65% – 84%', red: '< 65%' }}
              progressPct={metrics.controlEffectivenessRate}
              triggerText="Trigger: <65% triggers thematic root-cause review and Audit Committee pre-briefing for SOX reliance."
            />
          </div>

          {/* Entity Risk Aggregation Matrix */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Entity <GrcTerm termKey="risk_aggregation">Risk Aggregation</GrcTerm> Rollup
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Comparing <GrcTerm termKey="inherent_residual_risk">Inherent vs. Residual Risk</GrcTerm>{' '}
                  across Meridian FinTech entities based on live control assurance and exceptions.
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-600">
                    <th className="py-3 pl-5 pr-3">Entity</th>
                    <th className="py-3 px-3">Criticality Tier</th>
                    <th className="py-3 px-3">Inherent Risk</th>
                    <th className="py-3 px-3">Primary Control Health</th>
                    <th className="py-3 px-3 text-right">Pending / Escalated</th>
                    <th className="py-3 pl-3 pr-5 text-right">Residual Risk Posture</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {entityAggregation.map((row) => (
                    <tr key={row.entityName} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 pl-5 pr-3 font-medium text-slate-900">
                        {row.entityName}
                      </td>
                      <td className="py-3 px-3 text-slate-600">{row.tier}</td>
                      <td className="py-3 px-3 font-medium text-slate-700">{row.inherentRisk}</td>
                      <td className="py-3 px-3">
                        <StatusPill
                          status={row.controlStatus.status}
                          label={row.controlStatus.label}
                          compact
                        />
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                        {row.activeExceptions} pending · {row.escalatedExceptions} escalated
                      </td>
                      <td className="py-3 pl-3 pr-5 text-right">
                        <StatusPill
                          status={row.residualStatus}
                          label={row.residualLabel}
                          compact
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

interface FragmentRowProps {
  ctrl: ControlRecord;
  rag: { status: RagStatus; label: string };
  isExpanded: boolean;
  onToggleExpand: () => void;
  onUpdateControlTest: (controlId: string, field: 'tod' | 'toe', outcome: TestOutcome) => void;
}

function FragmentRow({
  ctrl,
  rag,
  isExpanded,
  onToggleExpand,
  onUpdateControlTest,
}: FragmentRowProps) {
  const outcomes: TestOutcome[] = ['Effective', 'Needs Attention', 'Deficient'];

  return (
    <>
      <tr className="hover:bg-slate-50/70 transition-colors">
        <td className="py-3.5 pl-5 pr-3 align-top">
          <button
            type="button"
            onClick={onToggleExpand}
            className="flex items-start gap-2 text-left group cursor-pointer"
          >
            <span className="mt-0.5 text-slate-400 group-hover:text-slate-700">
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
            <div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="font-mono font-semibold text-indigo-700">{ctrl.id}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{ctrl.entity}</span>
              </div>
              <div className="mt-0.5 font-medium text-slate-900 group-hover:text-indigo-900">
                {ctrl.name}
              </div>
            </div>
          </button>
        </td>
        <td className="py-3.5 px-3 align-top text-slate-600">{ctrl.authorityDoc}</td>
        <td className="py-3.5 px-3 align-top">
          <div className="text-slate-800 font-medium">{ctrl.owner}</div>
          <div className="text-[11px] text-slate-400">{ctrl.frequency}</div>
        </td>
        <td className="py-3.5 px-3 align-top">
          <select
            aria-label={`Test of Design outcome for ${ctrl.id}`}
            value={ctrl.tod}
            onChange={(e) =>
              onUpdateControlTest(ctrl.id, 'tod', e.target.value as TestOutcome)
            }
            className={`rounded-md border px-2 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer ${
              outcomeToRag(ctrl.tod) === 'green'
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                : outcomeToRag(ctrl.tod) === 'amber'
                  ? 'border-amber-200 bg-amber-50/70 text-amber-900'
                  : 'border-rose-200 bg-rose-50/70 text-rose-900'
            }`}
          >
            {outcomes.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </td>
        <td className="py-3.5 px-3 align-top">
          <select
            aria-label={`Test of Operating Effectiveness outcome for ${ctrl.id}`}
            value={ctrl.toe}
            onChange={(e) =>
              onUpdateControlTest(ctrl.id, 'toe', e.target.value as TestOutcome)
            }
            className={`rounded-md border px-2 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer ${
              outcomeToRag(ctrl.toe) === 'green'
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                : outcomeToRag(ctrl.toe) === 'amber'
                  ? 'border-amber-200 bg-amber-50/70 text-amber-900'
                  : 'border-rose-200 bg-rose-50/70 text-rose-900'
            }`}
          >
            {outcomes.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </td>
        <td className="py-3.5 pl-3 pr-5 align-top text-right">
          <StatusPill status={rag.status} label={rag.label} compact />
        </td>
      </tr>
      {isExpanded && (
        <tr className="bg-slate-50/70">
          <td colSpan={6} className="px-11 py-3.5 text-xs text-slate-600">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-3xl">
                <span className="font-semibold text-slate-800">Latest Assurance Evidence: </span>
                {ctrl.evidenceSummary}
              </div>
              <div className="font-mono text-[11px] text-slate-500 whitespace-nowrap tabular-nums">
                Last Tested: {ctrl.lastTested} · {ctrl.entityTier}
              </div>
            </div>
            {ctrl.tod === 'Deficient' && (
              <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-rose-700">
                <AlertTriangle className="h-3.5 w-3.5" />
                Design Deficiency Note: When ToD fails, re-architect the control design before
                expending 3LoD hours on ToE sample testing.
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

interface ExecutiveMetricCardProps {
  type: 'KRI' | 'KCI';
  title: string;
  value: string;
  unit: string;
  status: RagStatus;
  statusLabel: string;
  thresholds: { green: string; amber: string; red: string };
  progressPct: number;
  triggerText: string;
  extraControl?: React.ReactNode;
}

function ExecutiveMetricCard({
  type,
  title,
  value,
  unit,
  status,
  statusLabel,
  thresholds,
  progressPct,
  triggerText,
  extraControl,
}: ExecutiveMetricCardProps) {
  const barColor =
    status === 'green'
      ? 'bg-emerald-600'
      : status === 'amber'
        ? 'bg-amber-500'
        : 'bg-rose-600';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono font-semibold text-indigo-700">
              {type} · Board Appetite Metric
            </div>
            <h3 className="mt-0.5 text-sm font-semibold text-slate-900">{title}</h3>
          </div>
          <StatusPill status={status} label={statusLabel} compact />
        </div>

        <div className="mt-4 flex items-baseline gap-2.5">
          <span className="font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {value}
          </span>
          <span className="text-xs text-slate-500">{unit}</span>
        </div>

        {/* Visual Risk Appetite Bar */}
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-200 ${barColor}`}
              style={{ width: `${Math.max(8, Math.min(100, progressPct))}%` }}
            />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] font-mono tabular-nums">
            <div className="text-emerald-700">Green: {thresholds.green}</div>
            <div className="text-center text-amber-700">Amber: {thresholds.amber}</div>
            <div className="text-right text-rose-700">Red: {thresholds.red}</div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs leading-relaxed text-slate-600">{triggerText}</p>
        {extraControl}
      </div>
    </div>
  );
}
