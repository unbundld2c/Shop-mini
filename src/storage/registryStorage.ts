import {Registry} from '../models/registry'
import {STORAGE_KEYS} from './keys'

export async function saveRegistry(registry: Registry): Promise<boolean> {
  try {
    const shared = true
    const res = await (window as any).storage.set(
      STORAGE_KEYS.REGISTRY(registry.id),
      JSON.stringify(registry),
      shared
    )
    if (!res) return false
    const key = STORAGE_KEYS.USER_REGISTRIES(registry.createdBy)
    let list: string[] = []
    try {
      const existing = await (window as any).storage.get(key)
      if (existing?.value) list = JSON.parse(existing.value)
    } catch {}
    list.push(registry.id)
    await (window as any).storage.set(key, JSON.stringify(list), false)
    return true
  } catch {
    return false
  }
}

export async function getRegistry(registryId: string): Promise<Registry | null> {
  try {
    const res = await (window as any).storage.get(STORAGE_KEYS.REGISTRY(registryId), true)
    if (!res?.value) return null
    return JSON.parse(res.value) as Registry
  } catch {
    return null
  }
}

export async function loadUserRegistries(userId: string): Promise<Registry[]> {
  try {
    const key = STORAGE_KEYS.USER_REGISTRIES(userId)
    const res = await (window as any).storage.get(key)
    if (!res?.value) return []
    const ids: string[] = JSON.parse(res.value)
    const loaded = await Promise.all(ids.map(id => getRegistry(id)))
    return loaded.filter(Boolean) as Registry[]
  } catch {
    return []
  }
}

export async function initAnalytics(registryId: string): Promise<void> {
  await (window as any).storage.set(
    STORAGE_KEYS.REGISTRY_ANALYTICS(registryId),
    JSON.stringify({views: 0, shares: 0, purchases: 0}),
    true
  )
}

export async function incrementShare(registryId: string): Promise<void> {
  try {
    const reg = await getRegistry(registryId)
    if (!reg) return
    reg.shareCount = (reg.shareCount || 0) + 1
    reg.lastModified = new Date().toISOString()
    await saveRegistry(reg)
  } catch {}
}