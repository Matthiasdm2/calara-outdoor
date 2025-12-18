import Link from 'next/link'
import useTranslation from '../hooks/useTranslation'

export default function Footer() {
  const { t } = useTranslation()

  return (
  <footer className="py-12 mt-16 bg-beige border-t border-gray-200">
      <div className="container grid md:grid-cols-3 gap-6 items-start">
        <div>
          <strong className="text-lg">Calara Outdoor</strong>
          <div className="text-gray-600 text-sm mt-2">Artisanal teak furniture that gracefully weathers with character.</div>
        </div>
        <div className="hidden md:block">
          <nav className="flex flex-col gap-2 text-sm">
            <Link href="/" className="nav-link">{t('common.home')}</Link>
            <Link href="/collectie" className="nav-link">{t('common.collections')}</Link>
            <Link href="/over-ons" className="nav-link">{t('common.aboutUs')}</Link>
            <Link href="/contact" className="nav-link">{t('common.contact')}</Link>
          </nav>
        </div>
        <div className="text-sm">
          <div className="text-gray-600">{t('common.contact')}</div>
          <div className="text-gray-500 mt-2">info@calara-outdoor.com</div>
          <div className="text-gray-500">{t('common.address')}: Hooistraat 100, 9070 Heusden</div>
          <div className="mt-4 flex gap-3">
            <a className="text-gray-500 hover:text-gray-900" href="https://www.instagram.com/calaraoutdoor" aria-label="Instagram" title="Instagram">IG</a>
            <a className="text-gray-500 hover:text-gray-900" href="https://www.pinterest.com/calaraoutdoor" aria-label="Pinterest" title="Pinterest">PT</a>
          </div>
        </div>
      </div>

  <div className="container mt-8 text-center text-gray-500 text-sm">© {new Date().getFullYear()} Calara Outdoor — Made with respect for materials and makers.</div>
    </footer>
  )
}
