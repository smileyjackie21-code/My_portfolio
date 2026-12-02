import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Play } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  reducedMotion: boolean;
  onOpenDemo: (project: ProjectItem) => void;
}

function ProjectCard3D({
  project,
  index,
  reducedMotion,
  onOpenDemo,
}: {
  project: ProjectItem;
  index: number;
  reducedMotion: boolean;
  onOpenDemo: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glowX: 50, glowY: 50, active: false });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 9,
      ry: (px - 0.5) * 9,
      glowX: px * 100,
      glowY: py * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, glowX: 50, glowY: 50, active: false });

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1050px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.active ? -4 : 0}px)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm transition-colors hover:border-blue-500/60 hover:shadow-[0_18px_40px_-14px_rgba(37,99,235,0.3)] dark:border-slate-800 dark:bg-[#081124]/85 dark:hover:border-cyan-400/60 dark:hover:shadow-[0_18px_40px_-14px_rgba(6,182,212,0.25)]"
    >
      {/* Dynamic cursor-following specular spotlight */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(56, 189, 248, 0.14), transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        />
      )}

      <div className="relative z-20">
        <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-900 dark:border-slate-800">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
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
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-0.5 text-blue-600 dark:text-cyan-400">
                  /
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-20 border-t border-slate-200 px-6 py-4 dark:border-slate-800/90">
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
          <motion.button
            type="button"
            whileHover={reducedMotion ? undefined : { scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            onClick={() => onOpenDemo(project)}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Live Demo</span>
          </motion.button>
          <motion.a
            whileHover={reducedMotion ? undefined : { scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ reducedMotion, onOpenDemo }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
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
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
              onOpenDemo={onOpenDemo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
