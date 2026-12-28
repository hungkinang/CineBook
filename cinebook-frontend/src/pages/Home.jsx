import { useEffect, useState } from 'react'
import { api } from '../api/client'

const messages = {
  pending: 'Đang kiểm tra kết nối…',
  ready: 'Đã kết nối với máy chủ CineBook',
  offline: 'Chưa kết nối được. Hãy kiểm tra backend và thử lại.',
}

export default function Home() {
  const [status, setStatus] = useState('pending')
  useEffect(() => {
    if (status !== 'pending') return
    const controller = new AbortController()
    api.get('/health', { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) {
          setStatus(data.service === 'cinebook-backend' && data.status === 'UP' ? 'ready' : 'offline')
        }
      })
      .catch(() => { if (!controller.signal.aborted) setStatus('offline') })
    return () => controller.abort()
  }, [status])

  return (
    <main className="container min-vh-100 d-grid align-items-center py-5">
      <article className="ticket mx-auto d-flex rounded-4 shadow-lg">
        <section className="p-4 p-md-5 flex-grow-1">
          <small className="fw-bold">RẠP CHIẾU PHIM</small>
          <h1 className="display-3 fw-bold my-3">CineBook</h1>
          <p role="status" className={status}>{messages[status]}</p>
          <button className="btn btn-dark rounded-pill px-4 mt-2"
            disabled={status === 'pending'} onClick={() => setStatus('pending')}>
            Kiểm tra lại
          </button>
        </section>
        <aside aria-hidden="true" className="stub d-none d-sm-grid">01</aside>
      </article>
    </main>
  )
}
