import ContadorPersonalizado from './ContadorPersonalizado'

interface Props {
  nome: string
  descricao: string
}

export default function TecnologiaCard({ nome, descricao }: Props) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', margin: '0.5rem 0' }}>
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <ContadorPersonalizado title={nome} />
    </div>
  )
}   