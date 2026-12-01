import { cn } from '../../lib/cn'

type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent'

const variants: Record<Variant, string> = {
  default: 'border-border bg-muted text-muted-foreground',
  success: 'border-green-500/30 bg-green-500/10 text-green-600',
  warning: 'border-amber-500/30 bg-amber-500/10 text-amber-600',
  danger: 'border-destructive/40 bg-destructive/10 text-destructive',
  info: 'border-primary/40 bg-primary/10 text-primary',
  accent: 'border-accent/40 bg-accent/10 text-accent',
}

export default function Badge({ className, variant = 'default', ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase', variants[variant], className)} {...props} />
  )
}
