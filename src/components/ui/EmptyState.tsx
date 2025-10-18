export default function EmptyState({ title = 'Nothing here yet', description }: { title?: string; description?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
      <div className="text-base font-medium text-gray-700">{title}</div>
      {description && <div className="mt-1 text-sm">{description}</div>}
    </div>
  )
}
