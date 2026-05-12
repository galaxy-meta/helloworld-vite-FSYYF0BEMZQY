import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [timestamp, setTimestamp] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const now = new Date()
    setTimestamp(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC')
    requestAnimationFrame(() => setVisible(true))
  }, [])

  return (
    <main className={`app ${visible ? 'visible' : ''}`}>
      <div className="card">
        <h1 className="hero">Hello World</h1>
        <p className="subtitle">Vite · React · TypeScript</p>
        {timestamp && <code className="timestamp">{timestamp}</code>}
      </div>
    </main>
  )
}
