import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ExperienceSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
            Journey & Timeline
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
            Experience and hands-on engineering growth
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Timeline entries marked as editable placeholders can be customized with your specific
            internships, campus roles, and freelance milestones.
          </p>
        </motion.div>

        <div className="relative mt-12 space-y-8 pl-7 sm:pl-10">
          {/* Animated vertical timeline stem driven by GSAP ScrollTrigger */}
          <div
            aria-hidden="true"
            className="timeline-stem absolute top-2 bottom-2 left-2.5 w-px origin-top bg-gradient-to-b from-blue-600 via-cyan-500 to-violet-600 sm:left-3.5"
          />

          {EXPERIENCES.map((exp) => (
            <motion.article
              key={exp.id}
              whileHover={
                reducedMotion
                  ? undefined
                  : { x: 4, transition: { type: 'spring', stiffness: 320, damping: 24 } }
              }
              className="timeline-item relative rounded-2xl border border-slate-200 bg-white/90 p-6 transition-colors hover:border-blue-500/50 hover:shadow-[0_12px_32px_-12px_rgba(37,99,235,0.22)] dark:border-slate-800 dark:bg-[#081124]/85 dark:hover:border-cyan-400/50"
            >
              {/* Node indicator on stem */}
              <div
                aria-hidden="true"
                className="timeline-node absolute top-7 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border border-blue-500 bg-white shadow-[0_0_12px_rgba(37,99,235,0.45)] dark:bg-[#04070D] sm:-left-[33px]"
              >
                <Briefcase className="h-2.5 w-2.5 text-blue-600 dark:text-cyan-400" />
              </div>

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-cyan-400">
                    {exp.organization}
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  <span>{exp.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {exp.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 text-blue-600 dark:text-cyan-400">
                      /
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200 pt-4 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {exp.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span>{tech}</span>
                    {idx < exp.stack.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
