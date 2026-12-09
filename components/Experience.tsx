import React from 'react';
import { useData } from '../contexts/DataContext';

const Experience: React.FC = () => {
  const { experience } = useData();

  return (
    <section id="experience" className="py-20 md:py-24 px-6 border-b border-[#eef0f5]/[0.08]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-text mb-3">
            Experience
          </h2>
          <p className="text-base text-ink-secondary">
            SOC operations, detection engineering, and cloud security instruction.
          </p>
        </div>

        <div className="relative border-l border-[#eef0f5]/[0.08] ml-2 space-y-12 max-w-4xl">
          {experience.map((job, index) => {
            const isCurrent = index === 0 || job.period.includes('Present');
            return (
              <div key={job.id} className="relative pl-8">
                <div
                  className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-ink-bg ${
                    isCurrent ? 'bg-signal-400' : 'bg-ink-muted'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-medium text-ink-text">{job.role}</h3>
                    <div className="text-sm text-ink-secondary mt-0.5">{job.company}</div>
                  </div>
                  <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                    {job.period}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {job.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                      <span className="mt-2 w-1 h-1 rounded-full bg-ink-muted shrink-0" aria-hidden="true" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 text-xs font-mono text-ink-secondary bg-ink-card border border-[#eef0f5]/[0.08] rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
