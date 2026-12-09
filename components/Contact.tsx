import React, { useState } from 'react';
import { Mail, Linkedin, Github, Shield, BookOpen, Copy, Check } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const EMAIL = 'pratikchandrathakur@gmail.com';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const renderIcon = (icon: string) => {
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
    <footer id="contact" className="py-20 px-6 bg-ink-deepest">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-text mb-3">
            Get in touch
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary mb-8">
            Open to SOC Analyst and Detection Engineering roles, or conversations about SIEM tuning, adversary emulation, and security automation.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="h-11 px-5 rounded-lg bg-ink-text text-ink-bg text-sm font-medium inline-flex items-center gap-2 hover:bg-white active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
              <span>{EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="h-11 px-4 rounded-lg bg-ink-card border border-[#eef0f5]/[0.08] text-sm font-medium text-ink-secondary hover:text-ink-text hover:bg-ink-raised transition-colors duration-150 inline-flex items-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-signal-400" strokeWidth={1.5} />
                  <span className="text-ink-text">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" strokeWidth={1.5} />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-[#eef0f5]/[0.08] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-xs text-ink-muted">
            © {new Date().getFullYear()} Pratik Chandra Thakur
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.platform === 'Email' ? undefined : '_blank'}
                rel={link.platform === 'Email' ? undefined : 'noopener noreferrer'}
                className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink-text transition-colors duration-150"
                aria-label={link.platform}
              >
                {renderIcon(link.icon)}
                <span>{link.platform}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
