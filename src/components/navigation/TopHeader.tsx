import { motion } from 'framer-motion'
import { LogOut } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'

interface TopHeaderProps {
  title?: string
}

export function TopHeader({ title }: TopHeaderProps) {
  const logout = useAuthStore((s) => s.logout)
  const appName = import.meta.env.VITE_APP_NAME ?? 'PG Record Manager'

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/40 bg-white/70 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-md items-center justify-between px-5">
        <div className="space-y-0.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600/80">
            {appName}
          </p>
          {title && (
            <h1 className="text-[15px] font-bold tracking-tight text-zinc-900">
              {title}
            </h1>
          )}
        </div>
        
        <motion.div whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05 }}>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={logout} 
            aria-label="Logout"
            className="rounded-full bg-zinc-50 border border-zinc-100/50 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-800 transition-colors"
          >
            <LogOut className="h-4.5 w-4.5" />
          </Button>
        </motion.div>
      </div>
    </header>
  )
}
