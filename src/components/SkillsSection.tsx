import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

interface SkillsSectionProps {
  reducedMotion: boolean;
}

type CategoryFilter = 'All' | SkillItem['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Languages', 'Frontend', 'Tools & Core'];

export function SkillsSection({ reducedMotion }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
              Technical Toolkit
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
              Languages, frameworks, and developer tools
            </h2>
          </div>

          {/* Interactive category filter segmented control with animated pill highlight */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#081124]"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-indicator"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.3,
                  delay: reducedMotion ? 0 : Math.min(idx * 0.035, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={
                  reducedMotion
                    ? undefined
                    : { y: -4, transition: { type: 'spring', stiffness: 360, damping: 24 } }
                }
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-5 transition-colors hover:border-blue-500/50 hover:shadow-[0_12px_32px_-12px_rgba(37,99,235,0.28)] dark:border-slate-800 dark:bg-[#081124]/85 dark:hover:border-cyan-400/50 dark:hover:shadow-[0_12px_32px_-12px_rgba(6,182,212,0.22)]"
              >
                <div className="flex items-start gap-4">
                  <TechIcon
                    iconKey={skill.iconKey}
                    accent={skill.accent}
                    reducedMotion={reducedMotion}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </h3>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {skill.focus}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {skill.summary}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
