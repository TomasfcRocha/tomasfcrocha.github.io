'use client'

import { useState } from 'react'

export default function InputPage() {
  const [texto, setTexto] = useState('')
  const [tecnologia, setTecnologia] = useState('')

  const tecnologias = [
    'React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'Java'
  ]

  return (
    <div>
      <h2>Input</h2>

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escreva algo..."
      />
      <p>{texto}</p>

     <select
  value={tecnologia}
  onChange={(e) => setTecnologia(e.target.value)}
  style={{ background: '#fff', color: '#000', padding: '0.3rem' }}
>
  <option value="">Selecione...</option>
  {tecnologias.map((t) => (
    <option key={t} value={t} style={{ background: '#fff', color: '#000' }}>
      {t}
    </option>
  ))}
</select>   
      {tecnologia && <p>Tecnologia: {tecnologia}</p>}
    </div>
  )
}   