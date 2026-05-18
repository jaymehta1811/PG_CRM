import { cn } from '@/utils/cn'
import { Button } from '@/components/ui/button'

interface StickyFooterActionProps {
  label: string
  onClick: () => void
  loading?: boolean
  disabled?: boolean
  className?: string
}

export function StickyFooterAction({
  label,
  onClick,
  loading,
  disabled,
  className,
}: StickyFooterActionProps) {
  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-[calc(56px+env(safe-area-inset-bottom))] z-20 border-t border-zinc-200 bg-white/95 p-4 backdrop-blur',
        className,
      )}
    >
      <div className="mx-auto max-w-lg">
        <Button
          className="w-full"
          size="lg"
          onClick={onClick}
          disabled={disabled || loading}
        >
          {loading ? 'Saving...' : label}
        </Button>
      </div>
    </div>
  )
}
