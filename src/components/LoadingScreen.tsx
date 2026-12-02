import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
  onSkip: () => void;
}

export function LoadingScreen({ visible, onSkip }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04070D] text-slate-100"
          role="status"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#081124]">
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                AM
              </span>
            </div>
            <div className="h-0.5 w-36 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500"
              />
            </div>
            <button
              type="button"
              onClick={onSkip}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              Enter Portfolio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
