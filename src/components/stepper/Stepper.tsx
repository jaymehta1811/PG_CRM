import { cn } from '@/utils/cn'

interface Step {
  id: string
  label: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {steps.map((step, i) => (
        <div key={step.id} className="flex flex-1 items-center gap-2">
          <div
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
              i <= currentStep
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-200 text-zinc-500',
            )}
          >
            {i + 1}
          </div>
          <span
            className={cn(
              'hidden text-xs font-medium sm:block',
              i <= currentStep ? 'text-zinc-900' : 'text-zinc-400',
            )}
          >
            {step.label}
          </span>
          {i < steps.length - 1 && (
            <div
              className={cn(
                'mx-1 h-0.5 flex-1 rounded',
                i < currentStep ? 'bg-indigo-600' : 'bg-zinc-200',
              )}
            />
          )}
        </div>
      ))}
    </div>
  )
}
