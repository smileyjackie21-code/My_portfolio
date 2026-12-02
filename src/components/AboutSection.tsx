import { motion } from 'framer-motion';
import { Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AboutSection() {
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -20, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#081124] dark:hover:border-cyan-400/40">
              {!imgError ? (
                <img
                  src={PROFILE.avatarImage}
                  alt="Portrait of Abhishek M, Aspiring Software Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#081124] via-[#0F172A] to-[#1E1B4B] p-8 text-center">
                  <span className="font-display text-5xl font-bold tracking-tight text-white">
                    {PROFILE.initials}
                  </span>
                  <span className="mt-3 text-sm font-medium text-cyan-400">{PROFILE.name}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">About Me</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
                Engineering thoughtful software from fundamentals up
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                <p>{PROFILE.aboutIntro}</p>
                <p>{PROFILE.aboutGoals}</p>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  Core Engineering Interests
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROFILE.aboutInterests.map((interest, idx) => (
                    <motion.div
                      key={interest}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: reducedMotion ? 0 : idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={
                        reducedMotion
                          ? undefined
                          : { y: -2, transition: { type: 'spring', stiffness: 360, damping: 24 } }
                      }
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#081124]/80 dark:text-slate-200 dark:hover:border-cyan-400/40"
                    >
                      <span className="font-mono text-xs text-blue-600 dark:text-cyan-400">
                        0{idx + 1}
                      </span>
                      <span>{interest}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </motion.a>
              <motion.button
                type="button"
                whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Address</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
