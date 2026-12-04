import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EducationAndCertificatesSection } from './components/EducationAndCertificatesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GitHubActivitySection } from './components/GitHubActivitySection';
import { HeroScene3D } from './components/HeroScene3D';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE, type ProjectItem } from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { generateAndDownloadResumePdf } from './utils/generateResumePdf';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = useReducedMotion();
  const [isDark, setIsDark] = useState(true);
  const [loading, setLoading] = useState(() => !reducedMotion);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeDemoProject, setActiveDemoProject] = useState<ProjectItem | null>(null);
  const [resumeToast, setResumeToast] = useState(false);
  const [bgAudioMuted, setBgAudioMuted] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [isHeroFullscreen, setIsHeroFullscreen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Dynamic canonical URL and OpenGraph URL for SEO
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  // Brief animated loading screen
  useEffect(() => {
    if (reducedMotion) {
      setLoading(false);
      return;
    }
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  // Show Back-to-Top button after scrolling
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP ScrollTrigger choreography for timeline stem & items
  useEffect(() => {
    if (reducedMotion || !mainRef.current) return;

    const ctx = gsap.context(() => {
      const stem = mainRef.current?.querySelector('.timeline-stem');
      if (stem) {
        gsap.from(stem, {
          scaleY: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stem,
            start: 'top 85%',
            once: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          x: -18,
          y: 20,
          duration: 0.55,
          delay: index * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Play background video with audio on visit (auto-unmute on first gesture if browser blocks initial sound)
  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video || reducedMotion) return;

    let cancelled = false;
    const startBackgroundAudio = async () => {
      try {
        video.muted = false;
        video.volume = 0.85;
        await video.play();
        if (!cancelled) {
          setAudioBlocked(false);
        }
      } catch {
        video.muted = true;
        video.play().catch(() => {});
        if (!cancelled) {
          setAudioBlocked(true);
        }
      }
    };

    startBackgroundAudio();
    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!audioBlocked || bgAudioMuted || reducedMotion) return;

    const unlockAudio = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest('[data-sound-toggle="true"]')) {
        return;
      }
      const video = bgVideoRef.current;
      setAudioBlocked(false);
      if (video && !isHeroFullscreen) {
        video.muted = false;
        video.volume = 0.85;
        video.play().catch(() => {});
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
    };
  }, [audioBlocked, bgAudioMuted, isHeroFullscreen, reducedMotion]);

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return;
    const shouldMute = bgAudioMuted || audioBlocked || isHeroFullscreen || reducedMotion;
    video.muted = shouldMute;
    if (!shouldMute) {
      video.volume = 0.85;
      if (video.paused) {
        video.play().catch(() => {});
      }
    }
  }, [bgAudioMuted, audioBlocked, isHeroFullscreen, reducedMotion]);

  const handleToggleSound = () => {
    const video = bgVideoRef.current;
    if (audioBlocked) {
      setAudioBlocked(false);
      setBgAudioMuted(false);
      if (video && !isHeroFullscreen && !reducedMotion) {
        video.muted = false;
        video.volume = 0.85;
        video.play().catch(() => {});
      }
      return;
    }

    setBgAudioMuted((prev) => {
      const next = !prev;
      if (video && !isHeroFullscreen && !reducedMotion) {
        video.muted = next;
        if (!next) {
          video.volume = 0.85;
          video.play().catch(() => {});
        }
      }
      return next;
    });
  };

  const handleDownloadResume = () => {
    generateAndDownloadResumePdf();
    setResumeToast(true);
    window.setTimeout(() => setResumeToast(false), 3000);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#04070D] dark:text-slate-100">
      <LoadingScreen visible={loading} onSkip={() => setLoading(false)} />
      <CustomCursor reducedMotion={reducedMotion} />

      {/* Smooth scroll-progress hairline bar */}
      {!reducedMotion && (
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500"
        />
      )}

      {/* Fixed Page Background Video */}
      <div
        aria-hidden="true"
        style={{ containerType: 'size' }}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <video
          ref={bgVideoRef}
          src={`${import.meta.env.BASE_URL}assets/aistudio/igexport-DdJbpHySPgv_5d879c99.mp4`}
          autoPlay={!reducedMotion}
          loop
          muted={bgAudioMuted || audioBlocked || isHeroFullscreen || reducedMotion}
          playsInline
          preload="auto"
          style={{
            width: '100cqh',
            height: '100cqw',
            transform: 'translate(-50%, -50%) rotate(-90deg)',
          }}
          className="absolute top-1/2 left-1/2 max-w-none object-cover opacity-45 dark:opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/65 via-slate-50/55 to-slate-50/75 dark:from-[#04070D]/40 dark:via-[#04070D]/25 dark:to-[#04070D]/55" />
      </div>

      <div className="bg-architectural-grid pointer-events-none fixed inset-0 z-0 opacity-30" />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onDownloadResume={handleDownloadResume}
      />

      <main ref={mainRef} className="relative z-10">
        {/* 1. HOME / HERO */}
        <section id="home" className="pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Typographic Introduction with staggered choreography */}
              <div className="flex flex-col justify-between lg:col-span-6 dark:drop-shadow-[0_2px_14px_rgba(4,7,13,0.75)]">
                <div>
                  <motion.p
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: reducedMotion ? 0 : 0.05 }}
                    className="text-sm font-semibold text-blue-600 dark:text-cyan-400"
                  >
                    Software Engineering Portfolio
                  </motion.p>

                  <motion.h1
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: reducedMotion ? 0 : 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white [text-wrap:balance]"
                  >
                    {PROFILE.name}
                    <span className="mt-1 block bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500 bg-clip-text text-transparent">
                      {PROFILE.role}
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: reducedMotion ? 0 : 0.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
                  >
                    {PROFILE.tagline}
                  </motion.p>

                  {/* Primary Action Row with spring press feedback */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: reducedMotion ? 0 : 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mt-8 flex flex-wrap items-center gap-3"
                  >
                    <motion.a
                      whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                      href="#projects"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-[0_8px_24px_-6px_rgba(37,99,235,0.55)] transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    >
                      <span>Explore Projects</span>
                      <ArrowDown className="h-4 w-4" />
                    </motion.a>
                    <motion.button
                      type="button"
                      whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                      onClick={handleDownloadResume}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-[#081124] dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </motion.button>
                  </motion.div>
                </div>

                {/* Social Links & Theme Switch */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.35 }}
                  className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <motion.a
                      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.08 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abhishek M on GitHub"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-[#081124] dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                    >
                      <Github className="h-4 w-4" />
                    </motion.a>
                    <motion.a
                      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.08 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abhishek M on LinkedIn"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-[#081124] dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                    >
                      <Linkedin className="h-4 w-4" />
                    </motion.a>
                    <motion.a
                      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.08 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                      href={`mailto:${PROFILE.email}`}
                      aria-label="Email Abhishek M"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-[#081124] dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                    >
                      <Mail className="h-4 w-4" />
                    </motion.a>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => setIsDark((prev) => !prev)}
                    aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-[#081124] dark:text-slate-300 dark:hover:border-cyan-400"
                  >
                    {isDark ? (
                      <>
                        <Sun className="h-3.5 w-3.5 text-amber-400" />
                        <span>Light Mode</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5 text-blue-600" />
                        <span>Dark Mode</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </div>

              {/* Right 3D Interactive Scene */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 lg:min-h-[500px]"
              >
                <HeroScene3D
                  reducedMotion={reducedMotion}
                  isDark={isDark}
                  isGlobalMuted={bgAudioMuted || audioBlocked}
                  onToggleGlobalMute={handleToggleSound}
                  bgVideoRef={bgVideoRef}
                  onFullscreenChange={setIsHeroFullscreen}
                />
              </motion.div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-white/75 p-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800/80 dark:bg-[#081124]/55"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Core Languages
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  C · C++ · Java · Python
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Web Stack
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  React · TypeScript · Three.js
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Featured Projects
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  3 Interactive Case Studies
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Collaboration
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  Open to Internships & Roles
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <AboutSection />

        {/* 3. SKILLS */}
        <SkillsSection reducedMotion={reducedMotion} />

        {/* 4. PROJECTS */}
        <ProjectsSection
          reducedMotion={reducedMotion}
          onOpenDemo={(project) => setActiveDemoProject(project)}
        />

        {/* 5. EXPERIENCE */}
        <ExperienceSection />

        {/* 6 & 7. EDUCATION + CERTIFICATES */}
        <EducationAndCertificatesSection />

        {/* 8. GITHUB ACTIVITY */}
        <GitHubActivitySection />

        {/* 9. CONTACT */}
        <ContactSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white/80 py-10 dark:border-slate-800 dark:bg-[#04070D]/90">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Three.js, and Tailwind
            CSS.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-cyan-400"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-cyan-400"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="hover:text-blue-600 dark:hover:text-cyan-400"
            >
              Resume PDF
            </button>
          </div>
        </div>
      </footer>

      {/* Animated Resume Toast */}
      <AnimatePresence>
        {resumeToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            className="fixed bottom-20 left-5 z-40 rounded-lg border border-blue-500/40 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
          >
            Resume PDF downloaded (Abhishek_M_Resume.pdf)
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Video Audio Toggle */}
      {!reducedMotion && (
        <button
          type="button"
          data-sound-toggle="true"
          onClick={handleToggleSound}
          aria-label={bgAudioMuted || audioBlocked ? 'Enable background audio' : 'Mute background audio'}
          className="fixed bottom-5 left-5 z-40 inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 shadow-lg transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-[#081124] dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
        >
          {bgAudioMuted || audioBlocked ? (
            <>
              <VolumeX className="h-4 w-4 text-slate-400" />
              <span>{audioBlocked ? 'Enable Sound' : 'Muted'}</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-cyan-400" />
              <span>Sound On</span>
            </>
          )}
        </button>
      )}

      {/* Animated Back-to-Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.85, y: 12 }}
            whileHover={reducedMotion ? undefined : { y: -3, scale: 1.06 }}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 shadow-lg transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-[#081124] dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Interactive Live Project Demo Modal */}
      <ProjectDemoModal
        project={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
      />
    </div>
  );
}
