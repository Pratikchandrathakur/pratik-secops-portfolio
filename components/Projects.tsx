import React from 'react';
import { useData } from '../contexts/DataContext';
import { Github, Play, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  onLaunchApp?: (appId: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onLaunchApp }) => {
  const { projects } = useData();
  const featured = projects.slice(0, 2);
  const secondary = projects.slice(2);

  const renderCard = (project: Project, isFeatured: boolean) => {
    const isInProgress = project.status === 'In Development';

    return (
      <article
        key={project.id}
        className={`flex flex-col h-full bg-ink-card border border-[#eef0f5]/[0.08] rounded-2xl p-6 hover:border-[#eef0f5]/[0.16] transition-colors duration-150 ease-out ${
          isFeatured ? 'justify-between' : ''
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 text-xs text-ink-muted font-mono">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isInProgress ? 'bg-amber-400' : 'bg-signal-400'
                }`}
                aria-hidden="true"
              />
              <span>{project.category || project.status}</span>
            </div>

            <div className="flex items-center gap-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-2.5 rounded-md bg-ink-raised border border-[#eef0f5]/[0.08] text-xs font-mono text-ink-secondary hover:text-ink-text transition-colors duration-150 inline-flex items-center gap-1.5"
                  aria-label={`${project.title} GitHub repository`}
                >
                  <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
                </a>
              )}
              {project.demoUrl && onLaunchApp && (
                <button
                  type="button"
                  onClick={() => onLaunchApp(project.demoUrl!)}
                  className="h-8 px-3 rounded-md bg-ink-text text-ink-bg text-xs font-medium hover:bg-white transition-colors duration-150 inline-flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 fill-current" strokeWidth={1.5} />
                  <span>Open demo</span>
                </button>
              )}
            </div>
          </div>

          <h3 className={`${isFeatured ? 'text-xl' : 'text-lg'} font-medium text-ink-text leading-snug mb-3`}>
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-ink-secondary mb-6">
            {project.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[#eef0f5]/[0.06] flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs font-mono rounded bg-ink-deepest text-ink-secondary border border-[#eef0f5]/[0.06]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
            <span>{isInProgress ? 'In development' : project.status}</span>
            {project.repoNote && <span>{project.repoNote}</span>}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="projects" className="py-20 md:py-24 px-6 border-b border-[#eef0f5]/[0.08]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <h2 className="text-[28px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-text mb-3">
            Security engineering and research
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            Detection pipelines, SOC automation, and the labs I use to prove rules fire reliably.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featured.map((project) => renderCard(project, true))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((project) => renderCard(project, false))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
