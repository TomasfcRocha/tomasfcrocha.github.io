'use client'

import { useState, useEffect } from 'react'

function Relogio() {
  const [hora, setHora] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setHora(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div>
      <h2>Relógio</h2>
      <p style={{ fontSize: '2rem', fontFamily: 'monospace' }}>
        {hora.toLocaleTimeString('pt-PT')}
      </p>
    </div>
  )
}

export default function RelogioPage() {
  return <Relogio />
}   