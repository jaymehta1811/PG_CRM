import { motion, AnimatePresence } from 'framer-motion'
import { ShieldAlert, X } from 'lucide-react'
import { useErrorStore } from '@/store/errorStore'
import { Button } from '@/components/ui/button'

export function ErrorModal() {
  const { error, clearError } = useErrorStore()

  return (
    <AnimatePresence>
      {error && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={clearError}
          />

          {/* Centered Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              className="w-full max-w-sm overflow-hidden rounded-3xl border border-rose-500/20 bg-white/95 p-6 shadow-2xl backdrop-blur-md pointer-events-auto"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { type: 'spring', damping: 25, stiffness: 350 },
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 10,
                transition: { duration: 0.15 },
              }}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={clearError}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-50 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Graphic Icon Header */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 shadow-inner">
                  <ShieldAlert className="h-7 w-7 animate-bounce" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-zinc-900">
                  {error.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {error.message}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6">
                <Button
                  type="button"
                  variant="danger"
                  className="w-full shadow-lg shadow-rose-600/10 hover:shadow-rose-600/20"
                  onClick={clearError}
                >
                  Dismiss
                </Button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
