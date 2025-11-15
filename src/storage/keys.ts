export const STORAGE_KEYS = {
  USER_REGISTRIES: (userId: string) => `user:registries:${userId}`,
  REGISTRY: (registryId: string) => `registry:${registryId}`,
  REGISTRY_ANALYTICS: (registryId: string) => `analytics:registry:${registryId}`
}