import { cn } from '../../lib/cn'

type Variant = 'default' | 'success' | 'warning' | 'danger' | 'info'

const variants: Record<Variant, string> = {
  default: 'border-gray-300 bg-gray-50 text-gray-700',
  success: 'border-green-500/30 bg-green-50 text-green-700',
  warning: 'border-amber-500/30 bg-amber-50 text-amber-700',
  danger: 'border-red-500/30 bg-red-50 text-red-700',
  info: 'border-primary/30 bg-primary/10 text-primary',
}

export default function Badge({ className, variant = 'default', ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium', variants[variant], className)} {...props} />
  )
}
