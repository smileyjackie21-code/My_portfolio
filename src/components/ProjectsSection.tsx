import { ArrowUpRight, FolderGit2, Play } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  reducedMotion: boolean;
  onOpenDemo: (project: ProjectItem) => void;
}

function ProjectCard3D({
  project,
  reducedMotion,
  onOpenDemo,
}: {
  project: ProjectItem;
  reducedMotion: boolean;
  onOpenDemo: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 7 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#081124]/80 dark:hover:border-cyan-400/50"
    >
      <div>
        <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-900 dark:border-slate-800">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#081124] via-[#0F172A] to-[#1E1B4B] p-6 text-center">
              <FolderGit2 className="h-8 w-8 text-cyan-400" />
              <span className="font-display text-sm font-semibold text-white">
                {project.title}
              </span>
            </div>
          )}
        </div>

        <div className="p-6">
          <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
            {project.subtitle}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>

          <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {project.highlights.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-0.5 text-blue-600 dark:text-cyan-400">
                  /
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-800/90">
        {/* Zero-pill unboxed tech metadata with typographic separators */}
        <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
          {project.technologies.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2">
              <span>{tech}</span>
              {idx < project.technologies.length - 1 && (
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenDemo(project)}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ reducedMotion, onOpenDemo }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
            Selected Engineering Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
            Projects built with clean architecture and real utility
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Interactive applications showcasing front-end state management, 3D WebGL engineering,
            and structured academic data workflows. Launch any live demo to test directly in your
            browser.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              reducedMotion={reducedMotion}
              onOpenDemo={onOpenDemo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
