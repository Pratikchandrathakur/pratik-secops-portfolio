import React, { forwardRef } from 'react';

interface TerminalProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  onClick?: () => void;
  id?: string;
}

export const Terminal = forwardRef<HTMLDivElement, TerminalProps>(
  ({ children, title = 'bash', className = '', onClick, id }, ref) => {
    return (
      <div
        ref={ref}
        id={id}
        onClick={onClick}
        className={`rounded-2xl overflow-hidden border border-[#eef0f5]/[0.08] bg-ink-deepest flex flex-col ${className}`}
      >
        <div className="bg-ink-card px-4 py-3 flex items-center justify-between border-b border-[#eef0f5]/[0.08] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-400" aria-hidden="true" />
            <span className="text-xs font-mono text-ink-secondary">{title}</span>
          </div>
          <span className="text-xs font-mono text-ink-muted">Interactive shell</span>
        </div>
        <div className="p-5 font-mono text-[13px] leading-relaxed text-ink-secondary overflow-y-auto flex-1 cursor-text terminal-scrollbar">
          {children}
        </div>
      </div>
    );
  }
);

Terminal.displayName = 'Terminal';

export const CommandPrompt: React.FC<{ command: string; output?: React.ReactNode }> = ({ command, output }) => (
  <div className="mb-5 last:mb-0">
    <div className="flex gap-2 items-center text-ink-secondary">
      <span className="text-signal-400">pratik@soc</span>
      <span className="text-ink-muted">~/portfolio $</span>
      <span className="text-ink-text">{command}</span>
    </div>
    {output && (
      <div className="mt-2.5 text-ink-secondary pl-4 border-l border-[#eef0f5]/[0.08]">
        {output}
      </div>
    )}
  </div>
);
