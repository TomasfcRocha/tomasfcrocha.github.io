'use client'

import { useState, useEffect } from 'react'

export default function Contador() {
  const [contador, setContador] = useState(0)
  const [historico, setHistorico] = useState<number[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('contador')
    const savedHist = localStorage.getItem('contador-historico')
    if (saved !== null) setContador(parseInt(saved))
    if (savedHist) setHistorico(JSON.parse(savedHist))
  }, [])

  const atualizar = (novo: number) => {
    const limitado = Math.max(0, Math.min(10, novo))
    setContador(limitado)
    localStorage.setItem('contador', String(limitado))

    const novoHist = [...historico, limitado]
    setHistorico(novoHist)
    localStorage.setItem('contador-historico', JSON.stringify(novoHist))
  }

  const cor =
    contador <= 3 ? 'red' : contador <= 7 ? 'yellow' : 'green'

  return (
    <div>
      <h2>Contador</h2>
      <p style={{ color: cor, fontSize: '2rem', fontWeight: 'bold' }}>
        {contador}
      </p>
      <button onClick={() => atualizar(contador + 1)}>Incrementar</button>
      <button onClick={() => atualizar(contador - 1)}>Decrementar</button>
      <button onClick={() => atualizar(0)}>Reset</button>

      <h3>Histórico</h3>
      <ul>
        {historico.map((v, i) => (
          <li key={i}>{v}</li>
        ))}
      </ul>
    </div>
  )
}   