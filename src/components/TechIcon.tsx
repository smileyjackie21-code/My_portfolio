import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Coffee,
  Cpu,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Palette,
  Terminal,
  Wind,
} from 'lucide-react';
import type { SkillItem } from '../data/portfolioData';

interface TechIconProps {
  iconKey: SkillItem['iconKey'];
  accent: string;
  reducedMotion: boolean;
}

export function TechIcon({ iconKey, accent, reducedMotion }: TechIconProps) {
  const renderIcon = () => {
    switch (iconKey) {
      case 'c':
        return <Cpu className="h-5 w-5" />;
      case 'cpp':
        return <Braces className="h-5 w-5" />;
      case 'java':
        return <Coffee className="h-5 w-5" />;
      case 'python':
        return <Terminal className="h-5 w-5" />;
      case 'javascript':
        return <FileCode2 className="h-5 w-5" />;
      case 'typescript':
        return <Layers className="h-5 w-5" />;
      case 'html':
        return <Globe className="h-5 w-5" />;
      case 'css':
        return <Palette className="h-5 w-5" />;
      case 'react':
        return <Atom className="h-5 w-5" />;
      case 'tailwind':
        return <Wind className="h-5 w-5" />;
      case 'git':
        return <GitBranch className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
    }
  };

  const shouldSpin = iconKey === 'react' && !reducedMotion;

  return (
    <motion.div
      animate={
        shouldSpin
          ? { rotate: 360 }
          : reducedMotion
            ? undefined
            : { y: [0, -2, 0] }
      }
      transition={
        shouldSpin
          ? { duration: 12, repeat: Infinity, ease: 'linear' }
          : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
      }
      whileHover={
        reducedMotion
          ? undefined
          : {
              scale: 1.14,
              rotate: iconKey === 'react' ? 180 : 8,
              transition: { type: 'spring', stiffness: 360, damping: 16 },
            }
      }
      style={{
        color: accent,
        boxShadow: `0 0 20px -6px ${accent}55`,
      }}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/90 transition-colors group-hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/95 dark:group-hover:border-cyan-400/50"
    >
      {renderIcon()}
    </motion.div>
  );
}
