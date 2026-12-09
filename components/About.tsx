import React, { useState, useRef, useEffect } from 'react';
import { CommandPrompt, Terminal } from './Terminal';
import { SKILL_GROUPS, CERTIFICATIONS } from '../constants';

export const RESUME_URL = '/Pratik_Chandra_Thakur_Resume.pdf';

const ABOUT_TEXT = (
  <div className="space-y-2.5 text-[13px] leading-relaxed text-ink-secondary">
    <p>
      I spend my days on the defensive side: watching alerts, triaging them, and tuning detections until the noise goes away and the real signal stays.
    </p>
    <p>
      I&apos;m <span className="text-ink-text font-medium">Security Solution Lead</span> at CyberAlert Nepal, with 1.5+ years of SOC and detection work in Wazuh, plus hands-on Elastic, Splunk and Sentinel. I test my own rules by attacking my lab first, and I build the tools I wish I had.
    </p>
    <div className="pt-1">
      <div className="text-ink-muted mb-1.5">Current focus:</div>
      <ul className="list-disc pl-5 space-y-1">
        <li>SIEM use cases and false-positive reduction</li>
        <li>Adversary emulation to prove detections work</li>
        <li>Security automation (alert pipelines, release gates)</li>
      </ul>
    </div>
  </div>
);

const STATS_OUTPUT = (
  <div className="grid grid-cols-2 gap-3 mt-1">
    <div className="bg-ink-card p-3 rounded-lg border border-[#eef0f5]/[0.08]">
      <div className="text-xs text-ink-muted mb-1">TryHackMe rank</div>
      <div className="text-signal-400 font-medium tabular-nums">Top 4%</div>
    </div>
    <div className="bg-ink-card p-3 rounded-lg border border-[#eef0f5]/[0.08]">
      <div className="text-xs text-ink-muted mb-1">Certifications</div>
      <div className="text-ink-text font-medium tabular-nums">{CERTIFICATIONS.length} earned</div>
    </div>
  </div>
);

const RESUME_OUTPUT = (
  <div className="space-y-1.5 text-[13px]">
    <div className="text-signal-400">
      Opening Pratik_Chandra_Thakur_Resume.pdf in a new tab
    </div>
    <div className="text-ink-muted text-xs">
      Blocked by your browser?{' '}
      <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="text-ink-text underline">
        Open it here
      </a>
    </div>
  </div>
);

const FILES = ['about_me.txt', 'show_stats.py', 'resume.pdf'];
const COMMANDS = ['ls', 'cat', 'clear', 'help', 'exit', './show_stats.py', 'open', 'read', 'whoami'];

interface HistoryItem {
  id: number;
  command: string;
  output: React.ReactNode;
}

const About: React.FC = () => {
  const [isInteractive, setIsInteractive] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number>(-1);

  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (terminalRef.current && !terminalRef.current.contains(event.target as Node)) {
        setIsInteractive(false);
        setHistory([]);
        setInput('');
        setCmdHistory([]);
        setHistoryPointer(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [history, isInteractive]);

  useEffect(() => {
    if (isInteractive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isInteractive, history]);

  const handleTerminalClick = () => {
    if (!isInteractive) {
      setIsInteractive(true);
    }
    if (inputRef.current) inputRef.current.focus();
  };

  const handleResumeAction = () => {
    window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
    return RESUME_OUTPUT;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const newPtr = historyPointer === -1 ? cmdHistory.length - 1 : Math.max(0, historyPointer - 1);
      setHistoryPointer(newPtr);
      setInput(cmdHistory[newPtr]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyPointer === -1) return;
      const newPtr = historyPointer + 1;
      if (newPtr >= cmdHistory.length) {
        setHistoryPointer(-1);
        setInput('');
      } else {
        setHistoryPointer(newPtr);
        setInput(cmdHistory[newPtr]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      handleAutocomplete();
    }
  };

  const handleAutocomplete = () => {
    const parts = input.split(' ');
    if (parts.length === 1) {
      const matches = COMMANDS.filter((c) => c.startsWith(parts[0]));
      if (matches.length === 1) {
        setInput(matches[0] + (matches[0].endsWith('.py') ? '' : ' '));
      }
    } else if (parts.length === 2) {
      const currentArg = parts[1];
      const matches = FILES.filter((f) => f.startsWith(currentArg));
      if (matches.length === 1) {
        setInput(`${parts[0]} ${matches[0]}`);
      }
    }
  };

  const executeCommand = () => {
    const cmd = input.trim();
    if (cmd) {
      setCmdHistory((prev) => [...prev, cmd]);
      setHistoryPointer(-1);
    }

    if (!cmd) {
      setHistory((prev) => [...prev, { id: Date.now(), command: '', output: null }]);
      setInput('');
      return;
    }

    const args = cmd.split(' ');
    const baseCmd = args[0].toLowerCase();
    const arg1 = args[1]?.toLowerCase();
    let output: React.ReactNode = null;

    switch (baseCmd) {
      case 'ls':
        output = <div className="text-ink-text">about_me.txt  show_stats.py  resume.pdf</div>;
        break;
      case 'cat':
      case 'read':
      case 'open':
        if (!arg1) {
          output = <div className="text-ink-muted">Usage: {baseCmd} [filename]</div>;
        } else if (arg1 === 'about_me.txt') {
          output = ABOUT_TEXT;
        } else if (arg1 === 'resume.pdf') {
          output = handleResumeAction();
        } else if (arg1 === 'show_stats.py') {
          output = <div className="text-ink-muted">Executable script. Run with ./show_stats.py</div>;
        } else {
          output = <div className="text-[#e5484d]">File not found: {args[1]}</div>;
        }
        break;
      case './show_stats.py':
      case 'python':
        if (baseCmd === 'python' && arg1 !== 'show_stats.py') {
          output = <div className="text-[#e5484d]">File not found or not executable</div>;
        } else {
          output = STATS_OUTPUT;
        }
        break;
      case 'help':
        output = (
          <div className="text-ink-secondary space-y-1">
            <div className="text-ink-muted">Available commands:</div>
            <div><span className="text-signal-400">ls</span> — List files</div>
            <div><span className="text-signal-400">cat [file]</span> — Read file</div>
            <div><span className="text-signal-400">./show_stats.py</span> — Show rank and certifications</div>
            <div><span className="text-signal-400">clear</span> — Clear output</div>
            <div><span className="text-signal-400">exit</span> — Return to overview</div>
          </div>
        );
        break;
      case 'whoami':
        output = <div className="text-signal-400">pratik</div>;
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'exit':
        setIsInteractive(false);
        setHistory([]);
        setInput('');
        setCmdHistory([]);
        return;
      default:
        output = <div className="text-[#e5484d]">Command not found: {cmd}. Type help for commands</div>;
    }

    setHistory((prev) => [...prev, { id: Date.now(), command: cmd, output }]);
    setInput('');
  };

  return (
    <section id="about" className="py-20 md:py-24 px-6 border-b border-[#eef0f5]/[0.08]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Interactive Shell */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <Terminal
            ref={terminalRef}
            title={isInteractive ? 'bash — interactive' : 'pratik_profile.sh'}
            className="min-h-[540px] lg:h-[580px] w-full"
            onClick={handleTerminalClick}
          >
            {!isInteractive ? (
              <>
                <CommandPrompt command="cat about_me.txt" output={ABOUT_TEXT} />
                <CommandPrompt command="./show_stats.py" output={STATS_OUTPUT} />
                <div className="mt-5 pt-4 border-t border-[#eef0f5]/[0.06] flex items-center justify-between text-xs text-ink-muted">
                  <span>Click anywhere in this terminal to run commands</span>
                  <span className="px-2 py-0.5 rounded bg-ink-card border border-[#eef0f5]/[0.08] text-ink-secondary">
                    help
                  </span>
                </div>
              </>
            ) : (
              <div className="flex flex-col">
                <div className="text-ink-muted mb-4 text-xs">
                  Interactive mode enabled. Type ls or help to begin.
                </div>
                {history.map((item) => (
                  <CommandPrompt key={item.id} command={item.command} output={item.output} />
                ))}

                <div className="flex gap-2 items-center mt-2">
                  <span className="text-signal-400">pratik@soc</span>
                  <span className="text-ink-muted">~/portfolio $</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent outline-none border-none text-ink-text font-mono text-[13px] p-0 m-0"
                    autoComplete="off"
                    aria-label="Terminal command input"
                    autoFocus
                  />
                </div>
                <div ref={bottomRef} />
              </div>
            )}
          </Terminal>
        </div>

        {/* Right: Capabilities */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-text mb-4">
            About and capabilities
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary mb-8">
            The tools I use on the job and in my lab. ISC2 Certified in Cybersecurity, TCM Practical Ethical Hacking, First Class BSc (Hons) Computing.
          </p>

          <div className="space-y-5">
            {SKILL_GROUPS.map((g) => (
              <div key={g.group}>
                <h3 className="text-xs font-medium text-ink-muted mb-2">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-mono text-ink-secondary bg-ink-card border border-[#eef0f5]/[0.08] rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
