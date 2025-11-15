import {Button} from '@shopify/shop-minis-react'
import {useNavigateWithTransition} from '@shopify/shop-minis-react'

export function App() {
  const navigate = useNavigateWithTransition()
  return (
    <div className="pt-12 px-4 pb-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Registry</h1>
      <div className="space-y-4">
        <Button className="w-full" onClick={() => navigate('/create')}>Create Registry</Button>
        <Button className="w-full" variant="outline" onClick={() => navigate('/registries')}>My Registries</Button>
      </div>
    </div>
  )
}
