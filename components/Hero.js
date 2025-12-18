import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import useTranslation from '../hooks/useTranslation'

export default function Hero() {
  const [offset, setOffset] = useState(0)
  const { t } = useTranslation()

  useEffect(() => {
    if (typeof window === 'undefined') return
    let rafId = null
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY
        setOffset(Math.max(Math.min(y * 0.12, 80), -40))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])
  return (
    <section className="relative">
      <div className="container relative py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
          <div>
            <h1 className="hero-title font-display mb-4 md:mb-6">{t('hero.title')}</h1>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-gray-700 max-w-md hero-tag leading-relaxed">{t('hero.subtitle')}</p>

            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4">
              <Link className="btn-primary inline-block text-center" href="#collection">{t('hero.viewCollection')}</Link>
              <Link className="btn-ghost inline-block text-center" href="/contact">{t('hero.requestQuote')}</Link>
            </div>
          </div>

          <div className="w-full h-64 sm:h-80 md:h-96 relative rounded-lg overflow-hidden card-shadow hero-parallax mt-8 md:mt-0" style={{ transform: `translateY(${offset}px)` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/5 z-10"></div>
            <Image src="/images/teak-outdoor-living.png" alt="Luxury teak outdoor furniture Calara Outdoor - Timeless elegance for villas and resorts" fill style={{objectFit: 'cover'}} priority/>
          </div>
        </div>
      </div>
    </section>
  )
}
