import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Category } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

const INITIAL_VISIBLE = 9;

const Certifications: React.FC = () => {
  const { certifications } = useData();
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [showAll, setShowAll] = useState(false);

  const categories: (Category | 'All')[] = [
    'All',
    ...Object.values(Category).filter((c) => typeof c === 'string'),
  ];

  const filteredCerts =
    filter === 'All'
      ? certifications
      : certifications.filter((c) => c.category === filter);

  const visibleCerts =
    filter === 'All' && !showAll
      ? filteredCerts.slice(0, INITIAL_VISIBLE)
      : filteredCerts;

  return (
    <section id="certifications" className="py-20 md:py-24 px-6 border-b border-[#eef0f5]/[0.08]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-text mb-3">
              Certifications and credentials
            </h2>
            <p className="text-base text-ink-secondary">
              {certifications.length} verified credentials across security, development, and cloud operations.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 p-1 bg-ink-card rounded-xl border border-[#eef0f5]/[0.08] self-start lg:self-auto"
            role="tablist"
            aria-label="Filter certifications by category"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setShowAll(false);
                  }}
                  className={`h-8 px-3 rounded-lg text-[13px] transition-colors duration-150 ease-out ${
                    active
                      ? 'bg-ink-raised text-ink-text font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                      : 'text-ink-muted hover:text-ink-secondary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCerts.map((cert) => (
            <div
              key={cert.id}
              className="bg-ink-card border border-[#eef0f5]/[0.08] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs text-ink-muted">{cert.category}</span>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">{cert.date}</span>
                </div>
                <h3 className="text-[15px] font-medium text-ink-text leading-snug">
                  {cert.name}
                </h3>
              </div>

              <div className="pt-3 border-t border-[#eef0f5]/[0.06] flex items-center justify-between gap-3 text-xs">
                <span className="text-ink-secondary truncate">{cert.issuer}</span>
                {cert.credentialId && (
                  <span
                    className="font-mono text-ink-muted truncate max-w-[130px]"
                    title={cert.credentialId}
                  >
                    {cert.credentialId}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {filter === 'All' && filteredCerts.length > INITIAL_VISIBLE && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="h-10 px-4 rounded-lg bg-ink-card border border-[#eef0f5]/[0.08] text-sm font-medium text-ink-secondary hover:text-ink-text hover:bg-ink-raised transition-colors duration-150 inline-flex items-center gap-2"
            >
              {showAll ? (
                <>
                  <span>Show fewer</span>
                  <ChevronUp className="w-4 h-4" strokeWidth={1.5} />
                </>
              ) : (
                <>
                  <span className="tabular-nums">Show all {filteredCerts.length} certifications</span>
                  <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
