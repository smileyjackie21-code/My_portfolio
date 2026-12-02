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
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
              Technical Toolkit
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
              Languages, frameworks, and developer tools
            </h2>
          </div>

          {/* Interactive category filter segmented control */}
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
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="group rounded-2xl border border-slate-200 bg-white/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#081124]/80 dark:hover:border-cyan-400/50"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
