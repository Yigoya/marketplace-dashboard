import { cn } from '../../lib/cn'

export default function PageHeader({ title, actions, className }: { title: string; actions?: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between', className)}>
      <h2 className="text-xl font-semibold tracking-tight text-gray-900">{title}</h2>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}
