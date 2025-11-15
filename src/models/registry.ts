export enum RegistryType {
  WEDDING = 'wedding',
  BABY_SHOWER = 'baby_shower',
  BIRTHDAY = 'birthday',
  HOUSEWARMING = 'housewarming',
  HOLIDAY = 'holiday',
  GRADUATION = 'graduation',
  OTHER = 'other'
}

export enum ItemStatus {
  AVAILABLE = 'available',
  PURCHASED = 'purchased'
}

export type RegistryItem = {
  productId: string
  variantId: string
  title: string
  price: string
  currency: string
  imageUrl: string
  shopName: string
  shopId: string
  status: ItemStatus
  addedAt: string
  purchasedAt?: string
}

export type Registry = {
  id: string
  createdBy: string
  createdAt: string
  eventName: string
  eventType: RegistryType
  eventDate?: string
  personalMessage?: string
  items: RegistryItem[]
  shareUrl: string
  shareCount: number
  isActive: boolean
  lastModified: string
}