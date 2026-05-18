import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

interface SelectCardProps {
  title: string
  subtitle?: string
  selected?: boolean
  onClick: () => void
}

export function SelectCard({
  title,
  subtitle,
  selected,
  onClick,
}: SelectCardProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        'relative w-full rounded-[20px] border-2 p-5 text-left transition-all duration-300 min-h-[80px] shadow-sm select-none outline-none focus:outline-none',
        selected
          ? 'border-indigo-600 bg-indigo-50/50 shadow-md shadow-indigo-600/5 glow-primary'
          : 'border-zinc-200/60 bg-white/90 hover:border-zinc-300 hover:bg-white',
      )}
    >
      <AnimatePresence>
        {selected && (
          <motion.span 
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
            initial={{ scale: 0.7, opacity: 0, y: '-50%' }}
            animate={{ scale: 1, opacity: 1, y: '-50%' }}
            exit={{ scale: 0.7, opacity: 0, y: '-50%' }}
            transition={{ type: 'spring', damping: 15, stiffness: 300 }}
          >
            <Check className="h-4 w-4 stroke-[3]" />
          </motion.span>
        )}
      </AnimatePresence>
      <div className="pr-10">
        <p className="text-base font-extrabold tracking-tight text-zinc-900">{title}</p>
        {subtitle && (
          <p className="mt-1 text-xs font-semibold text-zinc-500">{subtitle}</p>
        )}
      </div>
    </motion.button>
  )
}
