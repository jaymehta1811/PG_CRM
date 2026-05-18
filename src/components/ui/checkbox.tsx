import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

interface CheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  className?: string
}

export function Checkbox({ checked, onCheckedChange, className }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors',
        checked
          ? 'border-indigo-600 bg-indigo-600 text-white'
          : 'border-zinc-300 bg-white',
        className,
      )}
    >
      {checked && <Check className="h-4 w-4" />}
    </button>
  )
}
