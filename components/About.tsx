import React, { useState, useRef, useEffect } from 'react';
import { CommandPrompt, Terminal } from './Terminal';
import { SKILL_GROUPS, CERTIFICATIONS } from '../constants';

export const RESUME_URL = '/Pratik_Chandra_Thakur_Resume.pdf';

const ABOUT_TEXT = (
  <div className="space-y-2 text-sm md:text-base leading-relaxed text-slate-300">
    <p>I spend my days on the defensive side: watching alerts, triaging them, and tuning detections until the noise goes away and the real signal stays.</p>
    <p>I'm <span className="text-primary-400">Security Solution Lead</span> at CyberAlert Nepal, with 1.5+ years of SOC and detection work in Wazuh, plus hands-on Elastic, Splunk and Sentinel. I test my own rules by attacking my lab first, and I build the tools I wish I had.</p>
    <br />
    <p className="text-slate-400"># Current focus:</p>
    <ul className="list-disc pl-5 space-y-1">
      <li>SIEM use cases &amp; false-positive reduction</li>
      <li>Adversary emulation to prove detections work</li>
      <li>Security automation (alert pipelines, release gates)</li>
    </ul>
  </div>
);

const STATS_OUTPUT = (
  <div className="grid grid-cols-2 gap-4 mt-2">
    <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
      <div className="text-xs text-slate-500">TRYHACKME RANK</div>
      <div className="text-primary-400 font-bold">TOP 4%</div>
    </div>
    <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
      <div className="text-xs text-slate-500">CERTIFICATIONS</div>
      <div className="text-purple-400 font-bold">{CERTIFICATIONS.length} EARNED</div>
    </div>
  </div>
);

const RESUME_OUTPUT = (
  <div className="space-y-2">
    <div className="text-primary-400">
      Opening 'Pratik_Chandra_Thakur_Resume.pdf' in a new tab...
    </div>
    <div className="text-slate-400 text-xs">
      Blocked by your browser? <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="text-primary-400 underline">Open it here</a>.
    </div>
  </div>
);

// Constants for Autocomplete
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
  
  // Command History State
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number>(-1);

  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Handle click outside to reset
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

  // Auto-scroll to bottom when history changes
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [history, isInteractive]);

  // Focus input when interactive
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
    const trimmedInput = input;
    const parts = trimmedInput.split(' ');
    
    if (parts.length === 1) {
      // Autocomplete command
      const matches = COMMANDS.filter(c => c.startsWith(parts[0]));
      if (matches.length === 1) {
        // If it's a script like ./show_stats.py, don't add space immediately if we want to support args later, 
        // but generally commands have a space after
        setInput(matches[0] + (matches[0].endsWith('.py') ? '' : ' '));
      }
    } else if (parts.length === 2) {
      // Autocomplete file arg
      const currentArg = parts[1];
      const matches = FILES.filter(f => f.startsWith(currentArg));
      if (matches.length === 1) {
        setInput(`${parts[0]} ${matches[0]}`);
      }
    }
  };

  const executeCommand = () => {
    const cmd = input.trim();
    
    // Add to history if not empty
    if (cmd) {
      setCmdHistory(prev => [...prev, cmd]);
      setHistoryPointer(-1); // Reset pointer
    }

    let output: React.ReactNode = null;

    if (!cmd) {
      setHistory(prev => [...prev, { id: Date.now(), command: '', output: null }]);
      setInput('');
      return;
    }

    // Command Parsing
    const args = cmd.split(' ');
    const baseCmd = args[0].toLowerCase();
    const arg1 = args[1]?.toLowerCase();

    switch (baseCmd) {
      case 'ls':
        output = <div className="text-primary-300">about_me.txt&nbsp;&nbsp;show_stats.py&nbsp;&nbsp;resume.pdf</div>;
        break;
      
      case 'cat':
      case 'read':
      case 'open':
        if (!arg1) {
          output = <div className="text-slate-400">Usage: {baseCmd} [filename]</div>;
        } else if (arg1 === 'about_me.txt') {
          output = ABOUT_TEXT;
        } else if (arg1 === 'resume.pdf') {
          output = handleResumeAction();
        } else if (arg1 === 'show_stats.py') {
          output = <div className="text-slate-400">Binary file (script). Execute with ./show_stats.py</div>;
        } else {
          output = <div className="text-red-400">File not found: {args[1]}</div>;
        }
        break;

      case './show_stats.py':
      case 'python': // Handle 'python show_stats.py'
        if (baseCmd === 'python' && arg1 !== 'show_stats.py') {
             output = <div className="text-red-400">File not found or not executable.</div>;
        } else {
             output = STATS_OUTPUT;
        }
        break;

      case 'help':
        output = (
          <div className="text-slate-400">
            Available commands:<br/>
            <span className="text-primary-400">ls</span> - List directory contents<br/>
            <span className="text-primary-400">cat/read [file]</span> - Read/Display file<br/>
            <span className="text-primary-400">./[script]</span> - Execute script<br/>
            <span className="text-primary-400">clear</span> - Clear terminal<br/>
            <span className="text-primary-400">exit</span> - Exit interactive mode
          </div>
        );
        break;

      case 'whoami':
        output = <div className="text-primary-400">root</div>;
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
        output = <div className="text-red-400">Command not found: {cmd}. Type 'help' for available commands.</div>;
    }

    setHistory(prev => [...prev, { id: Date.now(), command: cmd, output }]);
    setInput('');
  };

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Visual/Terminal */}
        <div className="order-2 lg:order-1 h-full">
          <Terminal 
            ref={terminalRef}
            title={isInteractive ? "bash - interactive" : "pratik_profile.sh"} 
            className="shadow-primary-900/20 h-[500px] w-full"
            onClick={handleTerminalClick}
          >
            {!isInteractive ? (
              // Static State (Demo)
              <>
                <CommandPrompt 
                  command="cat about_me.txt" 
                  output={ABOUT_TEXT} 
                />
                 <CommandPrompt 
                  command="./show_stats.py" 
                  output={STATS_OUTPUT} 
                />
                <div className="mt-4 flex gap-2 items-center animate-pulse text-slate-500">
                  <span>Click terminal to interact</span>
                  <span className="h-4 w-2 bg-primary-500/50 block"></span>
                </div>
              </>
            ) : (
              // Interactive State
              <div className="flex flex-col">
                <div className="text-slate-500 mb-4 text-xs">Interactive Mode Enabled. Type 'ls' to list files.</div>
                {history.map((item) => (
                  <CommandPrompt key={item.id} command={item.command} output={item.output} />
                ))}
                
                {/* Active Input Line */}
                <div className="flex gap-2 items-center text-primary-400">
                  <span className="text-blue-400">root@pratik</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-purple-400">~/portfolio</span>
                  <span className="text-slate-500">$</span>
                  <div className="relative flex-1">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="w-full bg-transparent outline-none border-none text-slate-100 font-mono p-0 m-0"
                      autoComplete="off"
                      autoFocus
                    />
                  </div>
                </div>
                <div ref={bottomRef} />
              </div>
            )}
          </Terminal>
        </div>

        {/* Right Column: Skills */}
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-primary-500 font-mono">01.</span>
            Technical Arsenal
          </h2>
          
          <div className="space-y-6">
            <p className="text-slate-400 text-lg">
               The tools I use on the job and in my lab. ISC2 Certified in Cybersecurity, TCM Practical Ethical Hacking, First Class BSc (Hons) Computing.
            </p>

            <div className="space-y-5">
              {SKILL_GROUPS.map((g) => (
                <div key={g.group}>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-primary-500 mb-2">{g.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span key={item} className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-800/60 border border-slate-700 rounded hover:border-primary-500/50 hover:text-primary-400 transition-colors">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;