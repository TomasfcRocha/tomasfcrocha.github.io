import ContadorPersonalizado from './ContadorPersonalizado'

interface Props {
  nome: string
  descricao: string
  versao: string
  autor: string
}

export default function TecnologiaDetailsCard({ nome, descricao, versao, autor }: Props) {
  return (
    <div style={{ border: '2px solid #3498db', padding: '1rem', borderRadius: '8px', margin: '0.5rem 0' }}>
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <p><strong>Versão:</strong> {versao}</p>
      <p><strong>Autor:</strong> {autor}</p>
      <ContadorPersonalizado title={nome} />
    </div>
  )
}   