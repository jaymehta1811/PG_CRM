import * as React from 'react'
import { motion } from 'framer-motion'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl font-bold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-11 min-w-11 select-none active:scale-98',
  {
    variants: {
      variant: {
        default: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20',
        secondary: 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border border-zinc-200/50',
        outline: 'border border-zinc-200 bg-white hover:bg-zinc-50 hover:text-zinc-900 text-zinc-700 shadow-sm',
        ghost: 'hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900',
        danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-md shadow-rose-600/10 hover:shadow-rose-600/20',
      },
      size: {
        default: 'h-11 px-4 py-2 text-sm',
        sm: 'h-9 rounded-lg px-3 text-xs',
        lg: 'h-12 rounded-xl px-6 text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <motion.button
      ref={ref as any}
      whileTap={{ scale: 0.98 }}
      className={cn(buttonVariants({ variant, size, className }))}
      {...(props as any)}
    />
  ),
)
Button.displayName = 'Button'
