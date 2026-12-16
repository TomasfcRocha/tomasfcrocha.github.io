'use client'

import { useState, useEffect } from 'react'

interface Props {
  title: string
}

export default function ContadorPersonalizado({ title }: Props) {
  const [likes, setLikes] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem(`likes-${title}`)
    if (saved !== null) setLikes(parseInt(saved))
  }, [title])

  const like = () => {
    const novo = likes + 1
    setLikes(novo)
    localStorage.setItem(`likes-${title}`, String(novo))
  }

  return (
    <button onClick={like} style={{ background: '#3498db', color: '#fff', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
      ❤️ {title}: {likes}
    </button>
  )
}   