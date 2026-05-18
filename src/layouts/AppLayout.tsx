import { Outlet } from 'react-router-dom'
import { BottomNav } from '@/components/navigation/BottomNav'
import { TopHeader } from '@/components/navigation/TopHeader'

interface AppLayoutProps {
  title?: string
}

export function AppLayout({ title }: AppLayoutProps) {
  return (
    <div className="min-h-dvh bg-zinc-50/50 pb-[calc(76px+env(safe-area-inset-bottom)+1.5rem)] relative transition-all duration-300">
      {/* Dynamic atmospheric ambient glow in background */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_120%,rgba(79,70,229,0.06),transparent_50%)] pointer-events-none" />
      
      <TopHeader title={title} />
      <main className="mx-auto max-w-md px-4 py-5">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
