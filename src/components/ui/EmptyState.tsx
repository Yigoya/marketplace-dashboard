export default function EmptyState({ title = 'Nothing here yet', description, action }: { title?: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/60 p-10 text-center text-muted-foreground backdrop-blur-sm">
      <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-muted/60 ring-1 ring-border flex items-center justify-center text-primary">ⓘ</div>
      <div className="text-lg font-semibold tracking-tight text-foreground">{title}</div>
      {description && <div className="mt-2 text-sm leading-relaxed max-w-md mx-auto">{description}</div>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
