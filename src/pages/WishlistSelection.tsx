import {usePopularProducts, ProductCard, List, Button} from '@shopify/shop-minis-react'
import {useNavigateWithTransition} from '@shopify/shop-minis-react'
import {useMemo, useState} from 'react'

export default function WishlistSelection() {
  const {products, fetchMore} = usePopularProducts()
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const navigate = useNavigateWithTransition()

  const rows = useMemo(() => {
    return products
      ? Array.from({length: Math.ceil(products.length / 2)}, (_, i) =>
          products.slice(i * 2, i * 2 + 2)
        )
      : []
  }, [products])

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const canContinue = selected.size > 0 && selected.size <= 50

  return (
    <div className="pt-12 px-4 pb-20">
      <h1 className="text-2xl font-bold mb-2 text-center">Select Items</h1>
      <p className="text-sm text-gray-600 mb-4 text-center">Choose up to 50 items</p>
      <List
        items={rows}
        height={600}
        showScrollbar={true}
        fetchMore={fetchMore}
        renderItem={row => (
          <div className="grid grid-cols-2 gap-4 p-4">
            {row.map(product => (
              <div key={product.id} onClick={() => toggle(product.id)}>
                <ProductCard product={product} selected={selected.has(product.id)} favoriteButtonDisabled />
              </div>
            ))}
          </div>
        )}
      />
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white">
        <Button className="w-full" disabled={!canContinue} onClick={() => navigate('/details', {state: {selectedIds: Array.from(selected)}})}>
          Continue ({selected.size})
        </Button>
      </div>
    </div>
  )
}