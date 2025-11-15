import {Button} from '@shopify/shop-minis-react'
import {useLocation} from 'react-router'
import {useShare} from '@shopify/shop-minis-react'
import {useState, useEffect} from 'react'
import {getRegistry, incrementShare} from '../storage/registryStorage'

export default function ShareRegistry() {
  const location = useLocation() as any
  const registryId: string | undefined = location?.state?.registryId
  const [shareUrl, setShareUrl] = useState('')
  const share = useShare()

  useEffect(() => {
    const fn = async () => {
      if (!registryId) return
      const reg = await getRegistry(registryId)
      if (reg) setShareUrl(reg.shareUrl)
    }
    fn()
  }, [registryId])

  const copyLink = async () => {
    if (!shareUrl) return
    await navigator.clipboard.writeText(shareUrl)
    await incrementShare(registryId!)
  }

  const nativeShare = async () => {
    if (!shareUrl) return
    await share({title: 'Registry', text: 'My registry', url: shareUrl})
    await incrementShare(registryId!)
  }

  return (
    <div className="pt-12 px-4 pb-20 text-center">
      <h1 className="text-2xl font-bold mb-4">Registry Created</h1>
      <span className="text-sm text-gray-700">{shareUrl}</span>
      <div className="mt-6 space-y-4">
        <Button className="w-full" onClick={copyLink}>Copy Link</Button>
        <Button className="w-full" variant="outline" onClick={nativeShare}>Share</Button>
      </div>
    </div>
  )
}