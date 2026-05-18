import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-zinc-50 px-4 py-8 relative overflow-hidden">
      {/* Decorative ambient glowing orbs */}
      <div className="absolute top-[-10%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-indigo-500/5 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[80vw] h-[80vw] rounded-full bg-indigo-600/5 blur-3xl" />

      <div className="w-full max-w-md z-10">
        <Outlet />
      </div>
    </div>
  )
}
