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
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04070D] text-slate-100"
          role="status"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6"
          >
            {/* Orbital dual-ring monogram */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-transparent border-t-cyan-400 border-r-blue-500"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-transparent border-b-violet-500 border-l-blue-400/70"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.35 }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#081124] shadow-[0_0_32px_rgba(37,99,235,0.35)]"
              >
                <span className="bg-gradient-to-br from-white via-cyan-200 to-blue-400 bg-clip-text font-display text-xl font-bold tracking-tight text-transparent">
                  AM
                </span>
              </motion.div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="font-display text-sm font-semibold tracking-wide text-slate-200"
              >
                Abhishek M
              </motion.p>
              <div className="h-0.5 w-40 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onSkip}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              Enter Portfolio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
