import {Button, Input, Select} from '@shopify/shop-minis-react'
import {useLocation} from 'react-router'
import {useNavigateWithTransition} from '@shopify/shop-minis-react'
import {useState} from 'react'
import {Registry, RegistryType, ItemStatus, RegistryItem} from '../models/registry'
import {saveRegistry, initAnalytics} from '../storage/registryStorage'

function uid() {
  return 'reg_' + Math.random().toString(36).slice(2)
}



export default function RegistryDetailsForm() {
  const location = useLocation() as any
  const selectedIds: string[] = location?.state?.selectedIds || []
  const navigate = useNavigateWithTransition()
  const [eventName, setEventName] = useState('')
  const [eventType, setEventType] = useState<RegistryType>(RegistryType.OTHER)
  const [eventDate, setEventDate] = useState<string | undefined>(undefined)
  const [personalMessage, setPersonalMessage] = useState('')

  const validName = eventName.trim().length >= 3 && eventName.trim().length <= 60
  const validMsg = personalMessage.length <= 200
  const canSubmit = validName && validMsg && selectedIds.length > 0
  const nameError = eventName.length > 0 && !validName ? '3–60 characters' : ''
  const msgError = personalMessage.length > 200 ? 'Max 200 characters' : ''

  const handleSubmit = async () => {
    if (!canSubmit) return
    const registryId = uid()
    const userId = 'current_user'
    const items: RegistryItem[] = selectedIds.map(id => ({
      productId: id,
      variantId: id,
      title: id,
      price: '0',
      currency: 'USD',
      imageUrl: '',
      shopName: '',
      shopId: '',
      status: ItemStatus.AVAILABLE,
      addedAt: new Date().toISOString()
    }))
    const shareUrl = `shop://mini/registry?id=${registryId}`
    const registry: Registry = {
      id: registryId,
      createdBy: userId,
      createdAt: new Date().toISOString(),
      eventName: eventName.trim(),
      eventType,
      eventDate,
      personalMessage: personalMessage.trim(),
      items,
      shareUrl,
      shareCount: 0,
      isActive: true,
      lastModified: new Date().toISOString()
    }
    const ok = await saveRegistry(registry)
    if (!ok) return
    await initAnalytics(registryId)
    navigate('/share', {state: {registryId}})
  }

  return (
    <div className="pt-12 px-4 pb-20">
      <h1 className="text-2xl font-bold mb-6 text-center">Registry Details</h1>
      <div className="space-y-4">
        <div>
          <Input value={eventName} onChange={e => setEventName((e.target as any).value)} placeholder="Event name" />
          {nameError && <span className="text-sm text-red-600">{nameError}</span>}
        </div>
        <Select value={eventType} onChange={e => setEventType((e.target as any).value)} options={Object.values(RegistryType).map(v => ({label: v, value: v}))} />
        <Input type="date" value={eventDate || ''} onChange={e => setEventDate((e.target as any).value)} />
        <div>
          <Input value={personalMessage} onChange={e => setPersonalMessage((e.target as any).value)} placeholder="Personal message (optional)" />
          {msgError && <span className="text-sm text-red-600">{msgError}</span>}
          <span className="text-xs text-gray-500">{personalMessage.length}/200</span>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white">
        <Button className="w-full" disabled={!canSubmit} onClick={handleSubmit}>Create Registry</Button>
      </div>
    </div>
  )
}