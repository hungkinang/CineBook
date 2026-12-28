export function isBackendReady(health) {
  return health?.service === 'cinebook-backend' && health.status === 'UP'
}
