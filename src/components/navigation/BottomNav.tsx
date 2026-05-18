import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { BOTTOM_NAV } from '@/constants/navigation'

export function BottomNav() {
  return (
    <nav className="fixed inset-x-4 bottom-[calc(8px+env(safe-area-inset-bottom))] z-40 mx-auto max-w-sm rounded-[24px] border border-white/30 bg-white/80 p-1.5 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-around relative">
        {BOTTOM_NAV.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className="relative flex min-h-[50px] flex-1 flex-col items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 outline-none select-none"
          >
            {({ isActive }) => (
              <>
                {/* Slidable background active indicator pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeBottomTab"
                    className="absolute inset-0 -z-10 rounded-2xl bg-indigo-50/70 border border-indigo-100/50"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <motion.div
                  className="flex flex-col items-center justify-center gap-0.5"
                  whileTap={{ scale: 0.88, y: -2 }}
                >
                  <Icon 
                    className={cn(
                      'h-5 w-5 transition-transform duration-200', 
                      isActive ? 'text-indigo-600 stroke-[2.5]' : 'text-zinc-400 stroke-[1.8]'
                    )} 
                  />
                  <span 
                    className={cn(
                      'font-semibold tracking-normal text-[10px] transition-colors', 
                      isActive ? 'text-indigo-600' : 'text-zinc-400'
                    )}
                  >
                    {label}
                  </span>
                </motion.div>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
