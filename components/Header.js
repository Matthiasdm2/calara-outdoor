import Link from 'next/link'
import clsx from 'clsx'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import useTranslation from '../hooks/useTranslation'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()
  const { t } = useTranslation()

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 10)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
  <header className={`py-4 z-30 ${isScrolled ? 'sticky top-0 left-0 right-0 bg-white/60 backdrop-blur-sm shadow-sm' : 'relative'}`}>
      <div className="container flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="Calara Outdoor" width={36} height={36} />
          <span className="text-2xl font-display tracking-wide">Calara Outdoor</span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="nav-link" aria-current={router.pathname === '/' ? 'page' : undefined}>{t('common.home')}</Link>
            <Link href="/collectie" className="nav-link" aria-current={router.pathname === '/collectie' ? 'page' : undefined}>{t('common.collections')}</Link>
            <Link href="/over-ons" className="nav-link" aria-current={router.pathname === '/over-ons' ? 'page' : undefined}>{t('common.aboutUs')}</Link>
            <Link href="/contact" className="nav-link" aria-current={router.pathname === '/contact' ? 'page' : undefined}>{t('common.contact')}</Link>
          </nav>
          <LanguageSwitcher />
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(v => !v)} className="btn-ghost">Menu</button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="md:hidden absolute left-0 right-0 bg-white mt-4 p-6 shadow-lg">
          <div className="flex justify-end">
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="btn-ghost">×</button>
          </div>
          <nav className="flex flex-col gap-4 mt-3">
            <Link href="/" className="nav-link" aria-current={router.pathname === '/' ? 'page' : undefined}>{t('common.home')}</Link>
            <Link href="/collectie" className="nav-link" aria-current={router.pathname === '/collectie' ? 'page' : undefined}>{t('common.collections')}</Link>
            <Link href="/over-ons" className="nav-link" aria-current={router.pathname === '/over-ons' ? 'page' : undefined}>{t('common.aboutUs')}</Link>
            <Link href="/contact" className="nav-link" aria-current={router.pathname === '/contact' ? 'page' : undefined}>{t('common.contact')}</Link>
            <div className="pt-4 border-t">
              <LanguageSwitcher />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
