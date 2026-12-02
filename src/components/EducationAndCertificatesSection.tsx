import { AnimatePresence, motion } from 'framer-motion';
import { Award, Eye, GraduationCap, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CERTIFICATES,
  EDUCATION,
  PROFILE,
  type CertificateItem,
} from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

type CertCategory = 'All' | CertificateItem['category'];
const CERT_CATEGORIES: CertCategory[] = ['All', 'Programming', 'Web Development', 'Version Control'];

export function EducationAndCertificatesSection() {
  const reducedMotion = useReducedMotion();
  const [certFilter, setCertFilter] = useState<CertCategory>('All');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  const visibleCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  return (
    <>
      {/* Education Section */}
      <section id="education" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
              Academic Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
              Education and computer science foundations
            </h2>
          </motion.div>

          <div className="mt-10 space-y-6">
            {EDUCATION.map((edu) => (
              <motion.div
                key={edu.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-slate-200 bg-white/90 p-6 transition-colors hover:border-blue-500/40 sm:p-8 dark:border-slate-800 dark:bg-[#081124]/85 dark:hover:border-cyan-400/40"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center dark:border-slate-800">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-cyan-400">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    <span>{edu.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{edu.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-600 dark:text-cyan-400">
                      {edu.gradeLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Relevant Coursework
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {edu.coursework.map((course, idx) => (
                        <span key={course} className="inline-flex items-center gap-2.5">
                          <span>{course}</span>
                          {idx < edu.coursework.length - 1 && (
                            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Academic Highlights
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                      {edu.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-0.5 text-blue-600 dark:text-cyan-400">
                            /
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 sm:py-24">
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
                Credentials & Training
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
                Certificates and technical coursework
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter certificates"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#081124]"
            >
              {CERT_CATEGORIES.map((category) => {
                const active = certFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertFilter(category)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-tab-indicator"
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
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {visibleCerts.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.93 }}
                  transition={{
                    duration: 0.3,
                    delay: reducedMotion ? 0 : idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -4, transition: { type: 'spring', stiffness: 360, damping: 24 } }
                  }
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-6 transition-colors hover:border-blue-500/50 hover:shadow-[0_12px_32px_-12px_rgba(37,99,235,0.25)] dark:border-slate-800 dark:bg-[#081124]/85 dark:hover:border-cyan-400/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span>{cert.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{cert.date}</span>
                      </div>
                      <Award className="h-5 w-5 shrink-0 text-blue-600 dark:text-cyan-400" />
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Issued by {cert.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {cert.skills.map((skill, sIdx) => (
                        <span key={skill} className="inline-flex items-center gap-2">
                          <span>{skill}</span>
                          {sIdx < cert.skills.length - 1 && (
                            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                    <motion.button
                      type="button"
                      whileHover={reducedMotion ? undefined : { scale: 1.04 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </motion.button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Interactive Certificate Preview Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate preview: ${previewCert.title}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewCert(null)}
              className="fixed inset-0 bg-black/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-[#071022] p-6 text-slate-100 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="rounded-xl border border-blue-500/30 bg-[#04070D] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="font-mono text-xs text-cyan-400">
                    Certificate of Completion
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    ID: {previewCert.credentialId}
                  </span>
                </div>

                <div className="my-8 text-center">
                  <p className="text-xs font-medium text-slate-400">Awarded to</p>
                  <p className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
                    {PROFILE.name}
                  </p>
                  <p className="mt-4 text-xs font-medium text-slate-400">
                    For successfully completing
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-cyan-400">
                    {previewCert.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm text-slate-300">
                    {previewCert.summary}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400 sm:flex-row">
                  <span>Issuer: {previewCert.issuer}</span>
                  <span className="font-mono tabular-nums">Issued: {previewCert.date}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
