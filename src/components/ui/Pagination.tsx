import Button from './Button'

export default function Pagination({ page, totalPages, onPrev, onNext }: { page: number; totalPages: number; onPrev: () => void; onNext: () => void }) {
  return (
    <div className="mt-4 flex items-center justify-center gap-2">
      <Button variant="outline" onClick={onPrev} disabled={page === 0}>Prev</Button>
      <span className="text-sm">Page {page + 1} / {Math.max(totalPages, 1)}</span>
      <Button variant="outline" onClick={onNext} disabled={page + 1 >= totalPages}>Next</Button>
    </div>
  )
}
