import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Shield, BookOpen } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  const renderSocialIcon = (icon: string) => {
    switch (icon) {
      case 'linkedin':
        return <Linkedin className="w-4 h-4" strokeWidth={1.5} />;
      case 'github':
        return <Github className="w-4 h-4" strokeWidth={1.5} />;
      case 'shield':
        return <Shield className="w-4 h-4" strokeWidth={1.5} />;
      case 'book':
        return <BookOpen className="w-4 h-4" strokeWidth={1.5} />;
      default:
        return <Mail className="w-4 h-4" strokeWidth={1.5} />;
    }
  };

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-20 px-6 border-b border-[#eef0f5]/[0.08]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column: clear identity, value prop, and two actions */}
        <div className="lg:col-span-6 animate-enter">
          <div className="inline-flex items-center gap-2.5 text-sm text-ink-secondary mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-400 shrink-0" aria-hidden="true" />
            <span>Security Solution Lead at CyberAlert Nepal</span>
          </div>

          <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.06] tracking-[-0.03em] text-ink-text mb-6">
            SOC triage, SIEM detection engineering, and adversary emulation
          </h1>

          <p className="text-[18px] leading-[1.6] text-ink-secondary max-w-[36rem] mb-8">
            I monitor alerts, write and tune Wazuh, Elastic, Splunk, and Sentinel rules, validate them against real attack techniques in the lab, and automate repetitive security workflows.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <a
              href="#projects"
              className="h-11 px-5 rounded-lg bg-ink-text text-ink-bg text-sm font-medium inline-flex items-center gap-2 hover:bg-white active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/50"
            >
              <span>View projects</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>

            <a
              href="/Pratik_Chandra_Thakur_Resume.pdf"
              download="Pratik_Chandra_Thakur_Resume.pdf"
              className="h-11 px-5 rounded-lg bg-ink-raised border border-[#eef0f5]/[0.08] text-ink-text text-sm font-medium inline-flex items-center gap-2 hover:bg-[#222735] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/50"
            >
              <Download className="w-4 h-4 text-ink-secondary" strokeWidth={1.5} />
              <span>Download resume</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.platform === 'Email' ? undefined : '_blank'}
                rel={link.platform === 'Email' ? undefined : 'noopener noreferrer'}
                className="inline-flex items-center gap-2 text-[13px] text-ink-muted hover:text-ink-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/50 rounded"
              >
                {renderSocialIcon(link.icon)}
                <span>{link.platform}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right column: real detection rule & baseline telemetry moment */}
        <div className="lg:col-span-6 animate-enter" style={{ animationDelay: '60ms' }}>
          <div className="rounded-2xl bg-ink-card border border-[#eef0f5]/[0.08] p-2">
            <div className="rounded-xl bg-ink-deepest border border-[#eef0f5]/[0.06] overflow-hidden">
              <div className="px-4 py-3 border-b border-[#eef0f5]/[0.08] flex items-center justify-between">
                <span className="font-mono text-xs text-ink-secondary">
                  wazuh-rules/sysmon_lsass.xml
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-400" aria-hidden="true" />
                  Validated
                </span>
              </div>

              <div className="p-4 font-mono text-xs leading-relaxed text-ink-secondary overflow-x-auto whitespace-nowrap">
                <div className="text-ink-muted">&lt;rule id="100412" level="12"&gt;</div>
                <div className="pl-4">
                  &lt;if_sid&gt;<span className="text-ink-text">61612</span>&lt;/if_sid&gt;
                </div>
                <div className="pl-4">
                  &lt;field name="win.eventdata.targetImage"&gt;
                  <span className="text-signal-400">lsass.exe$</span>&lt;/field&gt;
                </div>
                <div className="pl-4">
                  &lt;field name="win.eventdata.callTrace"&gt;
                  <span className="text-signal-400">comsvcs.dll</span>&lt;/field&gt;
                </div>
                <div className="pl-4">
                  &lt;mitre&gt;&lt;id&gt;<span className="text-ink-text">T1003.001</span>&lt;/id&gt;&lt;/mitre&gt;
                </div>
                <div className="pl-4">
                  &lt;description&gt;<span className="text-ink-text">LSASS memory dump via comsvcs.dll</span>&lt;/description&gt;
                </div>
                <div className="text-ink-muted">&lt;/rule&gt;</div>
              </div>

              <div className="grid grid-cols-3 border-t border-[#eef0f5]/[0.08] divide-x divide-[#eef0f5]/[0.08] bg-ink-card/50">
                <div className="p-4">
                  <div className="text-xs text-ink-muted mb-1">Emulation catch</div>
                  <div className="font-mono text-lg font-medium text-ink-text tabular-nums">100%</div>
                </div>
                <div className="p-4">
                  <div className="text-xs text-ink-muted mb-1">False positives</div>
                  <div className="font-mono text-lg font-medium text-signal-400 tabular-nums">0</div>
                </div>
                <div className="p-4">
                  <div className="text-xs text-ink-muted mb-1">Baseline window</div>
                  <div className="font-mono text-lg font-medium text-ink-text tabular-nums">48h</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
