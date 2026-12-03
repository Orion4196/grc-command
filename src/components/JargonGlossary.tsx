import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Quote, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { GlossaryCategory } from '../types/grc';

interface JargonGlossaryProps {
  focusedTermKey: string | null;
  onClearFocusedTerm: () => void;
}

const CATEGORIES: ('All' | GlossaryCategory)[] = [
  'All',
  'Governance & Strategy',
  'Risk & Metrics',
  'Controls & Assurance',
  'Audit & Remediation',
];

export function JargonGlossary({
  focusedTermKey,
  onClearFocusedTerm,
}: JargonGlossaryProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | GlossaryCategory>('All');

  // If navigated here via "Open in Cheat Sheet" from a tooltip, clear filters and scroll to term
  useEffect(() => {
    if (!focusedTermKey) return;
    setSearch('');
    setActiveCategory('All');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`glossary-term-${focusedTermKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [focusedTermKey]);

  const filteredTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        (item.acronym?.toLowerCase().includes(q) ?? false) ||
        item.plainEnglish.toLowerCase().includes(q) ||
        item.corporateExample.toLowerCase().includes(q) ||
        item.avpInterviewUsage.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [search, activeCategory]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Corporate GRC Jargon Cheat Sheet
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Searchable executive reference covering Governance, Risk & Metrics, Controls &
            Assurance, and Audit Remediation—complete with plain-English translations and exact AVP
            interview phrasing.
          </p>
        </div>
        <div className="text-xs text-slate-500 font-mono tabular-nums shrink-0">
          {filteredTerms.length} of {GLOSSARY_TERMS.length} terms shown
        </div>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (focusedTermKey) onClearFocusedTerm();
            }}
            placeholder="Search KRI, ToD, CAPA, FAIR, Material Weakness, Risk Appetite..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
          role="tablist"
          aria-label="Glossary categories"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => {
                setActiveCategory(cat);
                if (focusedTermKey) onClearFocusedTerm();
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Glossary Cards Grid */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <BookOpen className="mx-auto h-7 w-7 text-slate-400" />
          <p className="mt-3 text-sm font-medium text-slate-900">
            No GRC terms match “{search}”
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try searching by acronym (e.g., KRI, KCI, CAPA, MAP, ToD) or reset category filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCategory('All');
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Reset Glossary Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredTerms.map((item) => {
            const isFocused = focusedTermKey === item.key;

            return (
              <article
                key={item.key}
                id={`glossary-term-${item.key}`}
                className={`rounded-xl border bg-white p-5 flex flex-col justify-between transition-all ${
                  isFocused
                    ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-indigo-700">{item.category}</span>
                    {item.acronym && (
                      <span className="font-mono text-[11px] font-semibold text-slate-500">
                        {item.acronym}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1.5 text-base font-semibold text-slate-900">{item.term}</h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {item.plainEnglish}
                  </p>

                  <div className="mt-3.5 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">Enterprise Example: </span>
                    {item.corporateExample}
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-slate-200/80 bg-slate-50 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800">
                    <Quote className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                    <span>AVP Interview Phrasing</span>
                  </div>
                  <p className="mt-1 text-xs italic leading-relaxed text-slate-700">
                    {item.avpInterviewUsage}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
