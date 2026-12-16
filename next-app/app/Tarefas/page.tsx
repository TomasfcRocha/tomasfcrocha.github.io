'use client'

import { useState } from 'react'

interface Tarefa {
  id: number
  texto: string
}

export default function TarefasPage() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [nova, setNova] = useState('')
  const [editando, setEditando] = useState<number | null>(null)
  const [textoEdicao, setTextoEdicao] = useState('')

  const adicionar = () => {
    if (!nova.trim()) return
    setTarefas([...tarefas, { id: Date.now(), texto: nova }])
    setNova('')
  }

  const apagar = (id: number) => {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  const iniciarEdicao = (t: Tarefa) => {
    setEditando(t.id)
    setTextoEdicao(t.texto)
  }

  const guardarEdicao = () => {
    setTarefas(tarefas.map((t) =>
      t.id === editando ? { ...t, texto: textoEdicao } : t
    ))
    setEditando(null)
  }

  return (
    <div>
      <h2>Tarefas</h2>

      <input
        type="text"
        value={nova}
        onChange={(e) => setNova(e.target.value)}
        placeholder="Nova tarefa..."
      />
      <button onClick={adicionar}>Inserir</button>

      <ul>
        {tarefas.map((t) => (
          <li key={t.id}>
            {editando === t.id ? (
              <>
                <input value={textoEdicao} onChange={(e) => setTextoEdicao(e.target.value)} />
                <button onClick={guardarEdicao}>Guardar</button>
              </>
            ) : (
              <>
                {t.texto}
                <button onClick={() => iniciarEdicao(t)}>Editar</button>
                <button onClick={() => apagar(t.id)}>Apagar</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}   