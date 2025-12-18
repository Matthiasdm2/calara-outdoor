import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="container py-40 text-center">
      <h1 className="font-display text-6xl mb-4">404</h1>
  <p className="text-gray-700 mb-6">De pagina kon niet worden gevonden.</p>
      <Link href="/" className="btn-primary">Terug naar start</Link>
    </main>
  )
}
