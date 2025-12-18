import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import useTranslation from '../hooks/useTranslation'

export default function OverOns() {
  const { t } = useTranslation()
  return (
    <>
      <Head>
        <title>{t('seo.aboutTitle')}</title>
        <meta name="description" content={t('seo.aboutDescription')} />
        <meta name="keywords" content="about calara outdoor, artisanal teak furniture, European quality, sustainable craftsmanship, teak specialist, modern outdoor designs, villa furniture, resort furniture, company history" />
        <meta name="author" content="Calara Outdoor" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href="https://calara-outdoor.nl/over-ons" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://calara-outdoor.nl/over-ons" />
        <meta property="og:title" content={t('seo.aboutTitle')} />
        <meta property="og:description" content={t('seo.aboutDescription')} />
        <meta property="og:image" content="https://calara-outdoor.nl/images/craft.jpg" />
        <meta property="og:site_name" content="Calara Outdoor" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | Calara Outdoor" />
        <meta name="twitter:description" content="Artisanal teak furniture with European quality" />
        <meta name="twitter:image" content="https://calara-outdoor.nl/images/craft.jpg" />

        {/* About Page Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "name": "About Calara Outdoor",
              "description": "Learn more about Calara Outdoor: specialist in artisanal teak furniture",
              "url": "https://calara-outdoor.nl/over-ons",
              "mainEntity": {
                "@type": "Organization",
                "name": "Calara Outdoor",
                "description": "Calara Outdoor specializes in artisanal teak furniture with European quality. We combine traditional craftsmanship with modern designs for timeless outdoor furniture.",
                "foundingDate": "2024",
                "url": "https://calara-outdoor.nl",
                "logo": "https://calara-outdoor.nl/logo.svg",
                "sameAs": [
                  "https://www.instagram.com/calaraoutdoor",
                  "https://www.facebook.com/calaraoutdoor"
                ]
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
                  "name": "About Us",
                  "item": "https://calara-outdoor.nl/over-ons"
                }
              ]
            })
          }}
        />
      </Head>

      <Header />

      <section className="py-24">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="hero-title font-display mb-6">{t('about.aboutCalaraOutdoor')}</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              {t('about.aboutDescription')}
            </p>
          </div>

          <div className="prose prose-lg max-w-none mb-16">
            <p>
              {t('about.workApproach')}
            </p>
            <p>
              {t('about.luxuryBelief')}
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-display mb-6 text-center">Our Commitment to Quality</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-3">{t('about.homeDeliveryTitle')}</h3>
                <p className="text-gray-700 mb-6">
                  {t('about.homeDeliveryDescription')}
                </p>
                <h3 className="text-lg font-semibold mb-3">{t('about.rainCoversTitle')}</h3>
                <p className="text-gray-700">
                  {t('about.rainCoversDescription')}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">{t('about.teakOriginTitle')}</h3>
                <p className="text-gray-700">
                  {t('about.teakOriginDescription')}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-display mb-6 text-center">{t('about.calaraOutdoorStandsFor')}</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-gold mr-3">✓</span>
                <span>{t('about.timelessDesign')}</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✓</span>
                <span>{t('about.sustainableMaterials')}</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✓</span>
                <span>{t('about.fairPrice')}</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✓</span>
                <span>{t('about.seamlessExperience')}</span>
              </li>
            </ul>
          </div>

          <div className="text-center mb-12">
            <Link href="/collectie" className="btn-primary inline-block mr-4">
              {t('common.viewCollections')}
            </Link>
            <Link href="/contact" className="btn-ghost inline-block">
              {t('common.getInTouch')}
            </Link>
          </div>

          <div className="text-center">
            <blockquote className="text-xl italic text-gray-700 max-w-3xl mx-auto">
              {t('about.calaraOutdoorQuote')}
            </blockquote>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
