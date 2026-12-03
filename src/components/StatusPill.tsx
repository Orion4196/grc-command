import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { RagStatus } from '../types/grc';

interface StatusPillProps {
  status: RagStatus;
  label: string;
  compact?: boolean;
}

const STYLES: Record<RagStatus, { wrapper: string; iconColor: string }> = {
  green: {
    wrapper: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    iconColor: 'text-emerald-600',
  },
  amber: {
    wrapper: 'bg-amber-50 text-amber-800 border-amber-200',
    iconColor: 'text-amber-600',
  },
  red: {
    wrapper: 'bg-rose-50 text-rose-800 border-rose-200',
    iconColor: 'text-rose-600',
  },
};

export function StatusPill({ status, label, compact = false }: StatusPillProps) {
  const style = STYLES[status];
  const Icon =
    status === 'green'
      ? CheckCircle2
      : status === 'amber'
        ? AlertTriangle
        : XCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap shrink-0 ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-0.5 text-xs'
      } ${style.wrapper}`}
    >
      <Icon className={`h-3 w-3 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
