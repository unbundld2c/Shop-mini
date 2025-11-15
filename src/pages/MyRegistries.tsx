import {useEffect, useState} from 'react'
import {Button, Card} from '@shopify/shop-minis-react'
import {loadUserRegistries} from '../storage/registryStorage'
import {useNavigateWithTransition} from '@shopify/shop-minis-react'
import {Registry} from '../models/registry'

export default function MyRegistries() {
  const [registries, setRegistries] = useState<Registry[]>([])
  const navigate = useNavigateWithTransition()

  useEffect(() => {
    const fn = async () => {
      const list = await loadUserRegistries('current_user')
      const sorted = list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      setRegistries(sorted)
    }
    fn()
  }, [])

  return (
    <div className="pt-12 px-4 pb-6">
      <h1 className="text-2xl font-bold mb-4 text-center">My Registries</h1>
      {registries.length === 0 ? (
        <div className="space-y-4">
          <span className="text-gray-600">No registries yet</span>
          <Button className="w-full" onClick={() => navigate('/create')}>Create Registry</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {registries.map(r => (
            <Card key={r.id} onClick={() => navigate('/detail', {state: {registryId: r.id}})}>
            <div className="p-4">
              <div className="font-semibold">{r.eventName}</div>
              <div className="text-sm text-gray-600">{new Date(r.createdAt).toLocaleString()}</div>
              <div className="mt-3 flex gap-2">
                <Button className="flex-1" variant="outline" onClick={e => {e.stopPropagation(); navigator.clipboard.writeText(r.shareUrl)}}>Copy Link</Button>
                <Button className="flex-1" onClick={e => {e.stopPropagation(); navigate('/share', {state: {registryId: r.id}})}}>Share</Button>
              </div>
            </div>
          </Card>
          ))}
        </div>
      )}
    </div>
  )
}