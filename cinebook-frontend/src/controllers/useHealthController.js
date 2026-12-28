import { useEffect, useState } from 'react'
import { getHealth } from '../api/health'
import { isBackendReady } from '../models/health'

export function useHealthController() {
  const [status, setStatus] = useState('pending')

  useEffect(() => {
    if (status !== 'pending') return
    const controller = new AbortController()
    const { signal } = controller

    getHealth(signal)
      .then(health => {
        if (!signal.aborted) setStatus(isBackendReady(health) ? 'ready' : 'offline')
      })
      .catch(() => {
        if (!signal.aborted) setStatus('offline')
      })

    return () => controller.abort()
  }, [status])

  return { status, retry: () => setStatus('pending') }
}
