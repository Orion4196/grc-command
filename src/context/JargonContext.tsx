import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { GLOSSARY_BY_KEY } from '../data/glossaryData';
import { GlossaryTerm } from '../types/grc';

interface PopoverState {
  term: GlossaryTerm;
  rect: DOMRect;
  pinned: boolean;
}

interface JargonContextValue {
  translatorOn: boolean;
  openPopover: (termKey: string, el: HTMLElement, pinned: boolean) => void;
  scheduleClose: () => void;
  cancelClose: () => void;
  closeNow: () => void;
  jumpToGlossary: (termKey: string) => void;
}

const JargonContext = createContext<JargonContextValue | null>(null);

interface JargonProviderProps {
  translatorOn: boolean;
  onJumpToGlossary: (termKey: string) => void;
  children: React.ReactNode;
}

export function JargonProvider({
  translatorOn,
  onJumpToGlossary,
  children,
}: JargonProviderProps) {
  const [popover, setPopover] = useState<PopoverState | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeNow = useCallback(() => {
    cancelClose();
    setPopover(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setPopover((curr) => (curr && curr.pinned ? curr : null));
    }, 180);
  }, [cancelClose]);

  const openPopover = useCallback(
    (termKey: string, el: HTMLElement, pinned: boolean) => {
      if (!translatorOn) return;
      const term = GLOSSARY_BY_KEY[termKey];
      if (!term) return;
      cancelClose();
      const rect = el.getBoundingClientRect();
      setPopover((prev) => {
        if (pinned && prev && prev.term.key === termKey && prev.pinned) {
          return null;
        }
        return { term, rect, pinned };
      });
    },
    [translatorOn, cancelClose]
  );

  // Close popover if translator is switched OFF
  useEffect(() => {
    if (!translatorOn) {
      setPopover(null);
    }
  }, [translatorOn]);

  // Dismiss on Escape or outside click
  useEffect(() => {
    if (!popover) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeNow();
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (popoverRef.current?.contains(target)) return;
      if (target.closest('[data-grc-term]')) return;
      closeNow();
    };
    const handleScroll = () => {
      setPopover((curr) => (curr && curr.pinned ? curr : null));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [popover, closeNow]);

  const jumpToGlossary = useCallback(
    (termKey: string) => {
      closeNow();
      onJumpToGlossary(termKey);
    },
    [closeNow, onJumpToGlossary]
  );

  // Compute safe viewport-clamped position
  const getPopoverStyle = (rect: DOMRect): React.CSSProperties => {
    const width = Math.min(380, window.innerWidth - 24);
    const estimatedHeight = 250;
    const spaceBelow = window.innerHeight - rect.bottom;
    const placeAbove = spaceBelow < estimatedHeight && rect.top > estimatedHeight;

    let left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - width - 12));

    const top = placeAbove
      ? Math.max(12, rect.top - estimatedHeight - 10)
      : Math.min(window.innerHeight - estimatedHeight - 12, rect.bottom + 8);

    return {
      position: 'fixed',
      top,
      left,
      width,
      zIndex: 60,
    };
  };

  return (
    <JargonContext.Provider
      value={{
        translatorOn,
        openPopover,
        scheduleClose,
        cancelClose,
        closeNow,
        jumpToGlossary,
      }}
    >
      {children}
      {popover &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`GRC definition for ${popover.term.term}`}
            style={getPopoverStyle(popover.rect)}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/10 text-left"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-indigo-700">
                  {popover.term.category}
                </div>
                <h4 className="mt-0.5 text-sm font-semibold text-slate-900 leading-snug">
                  {popover.term.term}
                </h4>
              </div>
              <button
                type="button"
                onClick={closeNow}
                aria-label="Close definition"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
              <div>
                <div className="font-semibold text-slate-700">Plain-English Meaning</div>
                <p className="mt-0.5 text-slate-600">{popover.term.plainEnglish}</p>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-2.5">
                <div className="font-semibold text-slate-800">
                  How an AVP uses it in an interview
                </div>
                <p className="mt-1 italic text-slate-700">{popover.term.avpInterviewUsage}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                Corporate Jargon Translator
              </span>
              <button
                type="button"
                onClick={() => jumpToGlossary(popover.term.key)}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:text-indigo-900 transition-colors whitespace-nowrap"
              >
                Open in Cheat Sheet
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>,
          document.body
        )}
    </JargonContext.Provider>
  );
}

interface GrcTermProps {
  termKey: string;
  children?: React.ReactNode;
  className?: string;
}

export function GrcTerm({ termKey, children, className = '' }: GrcTermProps) {
  const ctx = useContext(JargonContext);
  const term = GLOSSARY_BY_KEY[termKey];
  const label = children ?? term?.acronym ?? term?.term ?? termKey;

  if (!ctx || !ctx.translatorOn || !term) {
    return <span className={className}>{label}</span>;
  }

  return (
    <button
      type="button"
      data-grc-term={termKey}
      onMouseEnter={(e) => ctx.openPopover(termKey, e.currentTarget, false)}
      onMouseLeave={ctx.scheduleClose}
      onFocus={(e) => ctx.openPopover(termKey, e.currentTarget, false)}
      onClick={(e) => {
        e.stopPropagation();
        ctx.openPopover(termKey, e.currentTarget, true);
      }}
      className={`inline cursor-help rounded-sm border-b border-dashed border-indigo-500/80 bg-indigo-50/60 px-1 py-0 text-inherit font-medium text-indigo-950 hover:bg-indigo-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors ${className}`}
    >
      {label}
    </button>
  );
}
