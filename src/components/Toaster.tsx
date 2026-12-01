import { useEffect } from 'react'
import { useToast } from '../store/toast'
import { cn } from '../lib/cn'

export default function Toaster() {
  const { toasts, dismiss } = useToast()

  useEffect(() => {
    const timers = toasts.map((t) => setTimeout(() => dismiss(t.id), 3500))
    return () => { timers.forEach(clearTimeout) }
  }, [toasts, dismiss])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-end sm:justify-end">
      <div className="flex w-full max-w-sm flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              'pointer-events-auto rounded-lg border p-3 shadow-lg backdrop-blur-sm animate-fade-in',
              t.variant === 'success' && 'border-green-500/30 bg-card/80 text-green-600',
              t.variant === 'error' && 'border-destructive/30 bg-card/80 text-destructive',
              (!t.variant || t.variant === 'default') && 'border-border bg-card/90 text-foreground',
            )}
          >
            {t.title && <div className="text-sm font-semibold">{t.title}</div>}
            <div className="text-sm">{t.message}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
