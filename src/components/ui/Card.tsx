import { cn } from '../../lib/cn'

export default function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'relative rounded-xl border border-border/60 bg-card/95 p-5 shadow-soft transition duration-300 hover:shadow-elevated hover:border-border/70 focus-within:shadow-elevated backdrop-blur-sm',
        'before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-white/40 before:to-white/10 dark:before:from-white/5 dark:before:to-white/0 before:pointer-events-none',
        className,
      )}
      {...props}
    />
  )
}
