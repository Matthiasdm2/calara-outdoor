import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useState, useEffect } from 'react'
import Reveal from '../components/Reveal'
import { useRouter } from 'next/router'
import { products } from '../data/products'
import useTranslation from '../hooks/useTranslation'

export default function Contact() {
  const router = useRouter()
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const pid = router.query.product
    if (pid) {
      const p = products.find(x => x.id === pid)
      if (p) setMessage(`I would like to receive a quote for ${p.name} (ref: ${p.id}).\n[Add additional details here]`)
    }
  }, [router.query.product])
  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setStatus(null)
    try {
      const body = { name, email, message, product: router.query.product || '' }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        setStatus({ error: json?.error || 'Something went wrong. Please try again later.' })
      } else {
        setName('')
        setEmail('')
        setMessage('')
        setStatus({ success: 'Message sent. We will contact you shortly.' })
      }
    } catch (err) {
      setStatus({ error: 'Something went wrong. Please try again later.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <Head>
        <title>{t('seo.contactTitle')}</title>
        <meta name="description" content={t('seo.contactDescription')} />
        <meta name="keywords" content="contact calara outdoor, quote teak furniture, custom outdoor furniture, luxury furniture advice, teak furniture quote, outdoor furniture consultation" />
        <meta name="author" content="Calara Outdoor" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href="https://calara-outdoor.nl/contact" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://calara-outdoor.nl/contact" />
        <meta property="og:title" content={t('seo.contactTitle')} />
        <meta property="og:description" content={t('seo.contactDescription')} />
        <meta property="og:image" content="https://calara-outdoor.nl/images/hero.jpg" />
        <meta property="og:site_name" content="Calara Outdoor" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact | Calara Outdoor" />
        <meta name="twitter:description" content="Free consultation for premium teak furniture" />
        <meta name="twitter:image" content="https://calara-outdoor.nl/images/hero.jpg" />

        {/* Contact Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ContactPage",
              "name": t('contact.contactPageTitle'),
              "description": t('contact.contactPageDescription'),
              "url": "https://calara-outdoor.nl/contact",
              "mainEntity": {
                "@type": "Organization",
                "name": "Calara Outdoor",
                "url": "https://calara-outdoor.nl",
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+31-XXX-XXXXXX",
                  "contactType": "customer service",
                  "availableLanguage": "English",
                  "contactOption": "TollFree"
                }
              }
            })
          }}
        />

        {/* Breadcrumbs */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://calara-outdoor.nl"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Contact",
                  "item": "https://calara-outdoor.nl/contact"
                }
              ]
            })
          }}
        />
      </Head>
      <Header />
      <main className="container py-20">
        <Reveal>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="font-display text-4xl mb-6">{t('contact.letsTalk')}</h1>
              <p className="text-lg text-gray-700 mb-8">
                {t('contact.talkDescription')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-display mb-6">{t('contact.sendUsMessage')}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
                  <input value={name} onChange={(e) => setName(e.target.value)} className="border rounded px-4 py-3" placeholder={t('contact.yourName')} required />
                  <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="border rounded px-4 py-3" placeholder={t('contact.emailAddress')} required />
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="border rounded px-4 py-3" rows="6" placeholder={t('contact.tellUsAboutProject')} required />
                  <input type="hidden" name="product" value={router.query.product || ''} />
                  <button className="btn-primary w-fit" disabled={submitting}>{submitting ? t('common.sending') : t('common.sendMessage')}</button>
                </form>
                {status?.success && <div className="mt-4 text-green-600">{t('common.messageSent')}</div>}
                {status?.error && <div className="mt-4 text-red-600">{t('common.somethingWentWrong')}</div>}
              </div>

              <div>
                <h2 className="text-2xl font-display mb-6">{t('contact.directContact')}</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.email')}</h3>
                    <p className="text-gray-600">info@calara-outdoor.nl</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.address')}</h3>
                    <p className="text-gray-600">Hooistraat 100<br />9070 Heusden</p>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-semibold mb-3">{t('contact.whatCanYouExpect')}</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• {t('contact.personalAdvice')}</li>
                    <li>• {t('contact.detailedQuote')}</li>
                    <li>• {t('contact.transparentPricing')}</li>
                    <li>• {t('contact.supportFromDesignToInstallation')}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  )
}
