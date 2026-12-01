import Button from './Button'

export default function Pagination({ page, totalPages, onPrev, onNext }: { page: number; totalPages: number; onPrev: () => void; onNext: () => void }) {
  const tp = Math.max(totalPages, 1)
  return (
    <div className="mt-6 flex items-center justify-center gap-3 text-sm">
      <Button size="sm" variant="outline" onClick={onPrev} disabled={page === 0} aria-label="Previous page">← Prev</Button>
      <div className="rounded-md border border-border bg-muted/40 px-3 py-1 font-medium text-muted-foreground">
        <span className="text-foreground">Page</span> {page + 1} <span className="mx-1">/</span> {tp}
      </div>
      <Button size="sm" variant="outline" onClick={onNext} disabled={page + 1 >= totalPages} aria-label="Next page">Next →</Button>
    </div>
  )
}
