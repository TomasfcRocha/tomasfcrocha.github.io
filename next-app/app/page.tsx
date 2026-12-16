import Link from 'next/link'
import MagiaDoJSX from './components/MagiaDoJSX/MagiaDoJSX'

export default function Page() {
  return (
    <div>
      <h2>Interfaces Modernos</h2>
      <p>Bem vindo à minha app em React e Next.js.</p>
      <MagiaDoJSX />

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
  <Link href="/caracteristicas" style={{ color: '#e74c3c' }}>caracteristicas</Link>
  <Link href="/components" style={{ color: '#3498db' }}>components</Link>
  <Link href="/data" style={{ color: '#2ecc71' }}>data</Link>
  <Link href="/produtos" style={{ color: '#f39c12' }}>produtos</Link>
  <Link href="/sobre" style={{ color: '#9b59b6' }}>sobre</Link>
  <Link href="/tecnologias" style={{ color: '#1abc9c' }}>tecnologias</Link>
</nav>   
    </div>
  )
}   