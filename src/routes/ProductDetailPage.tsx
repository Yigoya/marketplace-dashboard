import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProduct } from '../services/products'
import type { Product } from '../types'
import { imageUrl } from '../lib/api'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [item, setItem] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const pid = Number(id)
    if (!Number.isFinite(pid)) return
    getProduct(pid).then(setItem).finally(()=> setLoading(false))
  }, [id])

  if (loading) return <div>Loading...</div>
  if (!item) return <div>Product not found</div>

  return (
    <div className="space-y-6">
      <PageHeader title="Product Details" />
      <div className="flex flex-col gap-6 md:flex-row">
        <Card className="w-full md:w-96">
          <div className="grid grid-cols-3 gap-2">
            {item.images?.length ? (
              item.images.map((img, idx) => (
                <img key={idx} src={imageUrl(img)} alt={item.name} className="h-28 w-full rounded object-cover" />
              ))
            ) : (
              <div className="text-sm text-gray-500">No images</div>
            )}
          </div>
        </Card>
        <Card className="flex-1">
          <h1 className="text-2xl font-semibold">{item.name}</h1>
          <div className="mt-1 text-gray-600">{item.description}</div>
          <div className="mt-3 text-lg font-medium">{item.currency} {item.price}</div>
          <div className="mt-1 text-sm text-gray-600">Stock: {item.stockQuantity} • Min order: {item.minOrderQuantity}</div>
          <div className="mt-2 text-sm">Category: {item.category || '-'}</div>
          <div className="text-sm">SKU: {item.sku || '-'}</div>
          <div className="mt-2 text-sm">Active: {String(item.active)}</div>
          {item.specifications && (
            <div className="mt-3">
              <h3 className="text-sm font-semibold text-gray-700">Specifications</h3>
              <div className="text-sm text-gray-700 whitespace-pre-wrap">{item.specifications}</div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
