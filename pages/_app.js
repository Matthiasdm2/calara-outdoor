import '../styles/globals.css'
import { Inter, Playfair_Display } from 'next/font/google'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export default function App({ Component, pageProps }) {
  const router = useRouter()
  const [out, setOut] = useState(false)

  useEffect(() => {
    const start = () => setOut(true)
    const done = () => setOut(false)
    router.events.on('routeChangeStart', start)
    router.events.on('routeChangeComplete', done)
    router.events.on('routeChangeError', done)
    return () => {
      router.events.off('routeChangeStart', start)
      router.events.off('routeChangeComplete', done)
      router.events.off('routeChangeError', done)
    }
  }, [router.events])

  return (
    <div className={`${inter.variable} ${playfair.variable} page-transition ${out ? 'page-transition-out' : ''}`}>
      <Component {...pageProps} />
    </div>
  )
}
