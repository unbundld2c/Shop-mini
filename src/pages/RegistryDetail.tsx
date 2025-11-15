import {useEffect, useState} from 'react'
import {useLocation} from 'react-router'
import {Button, Card} from '@shopify/shop-minis-react'
import {useNavigateWithTransition} from '@shopify/shop-minis-react'
import {getRegistry} from '../storage/registryStorage'
import {Registry} from '../models/registry'

export default function RegistryDetail() {
  const location = useLocation() as any
  const registryId: string | undefined = location?.state?.registryId
  const [registry, setRegistry] = useState<Registry | null>(null)
  const navigate = useNavigateWithTransition()

  useEffect(() => {
    const fn = async () => {
      if (!registryId) return
      const reg = await getRegistry(registryId)
      if (reg) setRegistry(reg)
    }
    fn()
  }, [registryId])

  if (!registry) return <div className="p-4 text-center">Loading…</div>

  return (
    <div className="pt-12 px-4 pb-6">
      <h1 className="text-2xl font-bold mb-4 text-center">{registry.eventName}</h1>
      <div className="space-y-4">
        {registry.items.map(item => (
          <Card key={item.productId}>
            <div className="p-4">
              <div className="font-semibold">{item.title}</div>
              <div className="text-sm text-gray-600">{item.shopName}</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-medium">{item.status}</span>
                <span className="text-sm text-gray-600">{item.currency} {item.price}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        <Button className="w-full" onClick={() => navigator.clipboard.writeText(registry.shareUrl)}>Copy Share Link</Button>
        <Button className="w-full" variant="outline" onClick={() => navigate('/registries')}>Back to List</Button>
      </div>
    </div>
  )
}