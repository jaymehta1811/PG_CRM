import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Building2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AnimatedPage } from '@/components/common/AnimatedPage'
import { loginSchema, type LoginFormValues } from '@/schemas/auth.schema'
import { useLogin } from '@/features/auth/useLogin'

export function LoginPage() {
  const login = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '', password: '', remember: true },
  })

  return (
    <AnimatedPage>
      <motion.div 
        className="rounded-3xl border border-white/40 bg-white/90 p-8 shadow-premium backdrop-blur-md"
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      >
        <div className="mb-8 flex flex-col items-center text-center">
          {/* Logo container with floating ambient shadow and glow */}
          <motion.div 
            className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            <Building2 className="h-8 w-8" />
          </motion.div>
          
          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900">Welcome back</h1>
          <p className="mt-1.5 text-sm text-zinc-500 font-medium">
            Sign in to manage your PG records
          </p>
        </div>

        <form
          className="space-y-5"
          onSubmit={handleSubmit((data) => login.mutate(data))}
        >
          <div className="space-y-1.5">
            <Label htmlFor="identifier" className="text-zinc-700 font-bold text-xs uppercase tracking-wider">
              Phone or Email
            </Label>
            <Input
              id="identifier"
              placeholder="owner@pg.com"
              autoComplete="username"
              className="bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white transition-all duration-200 border-zinc-200/60"
              {...register('identifier')}
            />
            {errors.identifier && (
              <motion.p 
                className="text-xs font-semibold text-rose-600"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {errors.identifier.message}
              </motion.p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-zinc-700 font-bold text-xs uppercase tracking-wider">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              className="bg-zinc-50/50 hover:bg-zinc-50 focus:bg-white transition-all duration-200 border-zinc-200/60"
              {...register('password')}
            />
            {errors.password && (
              <motion.p 
                className="text-xs font-semibold text-rose-600"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {errors.password.message}
              </motion.p>
            )}
          </div>

          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 select-none">
            <input
              type="checkbox"
              className="h-5 w-5 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500/20 focus:ring-offset-0 focus:outline-none transition-colors"
              {...register('remember')}
            />
            <span className="text-sm font-semibold text-zinc-600 hover:text-zinc-800 transition-colors">
              Remember me
            </span>
          </label>

          <Button 
            type="submit" 
            className="w-full shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all" 
            size="lg" 
            disabled={login.isPending}
          >
            {login.isPending ? 'Signing in...' : 'Login'}
          </Button>
        </form>
      </motion.div>
    </AnimatedPage>
  )
}
