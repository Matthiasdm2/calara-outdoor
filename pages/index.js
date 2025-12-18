import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/Header'
import Image from 'next/image'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import Footer from '../components/Footer'
import CollectionCard from '../components/CollectionCard'
import CollectionNavigation from '../components/CollectionNavigation'
// Removed Gallery & Newsletter to keep homepage focused on collection + contact
import { products } from '../data/products'
import { useRouter } from 'next/router'
import useTranslation from '../hooks/useTranslation'

export default function Home() {
  const router = useRouter()
  const { t } = useTranslation()
  const { locale } = router

  return (
    <div>
      <Head>
        <title>{t('seo.homeTitle')}</title>
        <meta name="description" content={t('seo.homeDescription')} />
        <meta name="keywords" content="teak furniture, outdoor furniture, luxury garden furniture, premium teak, sustainable furniture, handcrafted, Cala Teak, Azur Lounge, Monaco Block, villa furniture, resort furniture, European design, outdoor living" />
        <meta name="author" content="Calara Outdoor" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="language" content={locale === 'nl' ? 'Dutch' : 'English'} />
        <meta name="geo.region" content="NL" />
        <meta name="geo.placename" content="Netherlands" />
        <link rel="canonical" href={`https://calara-outdoor.nl${locale === 'nl' ? '/nl' : ''}/`} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://calara-outdoor.nl${locale === 'nl' ? '/nl' : ''}/`} />
        <meta property="og:title" content={t('seo.homeTitle')} />
        <meta property="og:description" content={t('seo.homeDescription')} />
        <meta property="og:image" content="https://calara-outdoor.nl/images/hero.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Calara Outdoor" />
        <meta property="og:locale" content={locale === 'nl' ? 'nl_NL' : 'en_US'} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`https://calara-outdoor.nl${locale === 'nl' ? '/nl' : ''}/`} />
        <meta name="twitter:title" content={t('seo.homeTitle')} />
        <meta name="twitter:description" content={t('seo.homeDescription')} />
        <meta name="twitter:image" content="https://calara-outdoor.nl/images/hero.jpg" />

        {/* Additional SEO */}
        <meta name="theme-color" content="#D4AF37" />
        <meta name="msapplication-TileColor" content="#D4AF37" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Calara Outdoor",
              "url": "https://calara-outdoor.nl",
              "logo": "https://calara-outdoor.nl/logo.svg",
              "description": "Calara Outdoor specializes in exclusive teak furniture with European elegance. We offer 7 unique collections of handcrafted teak furniture for villas, resorts and modern homes.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "NL"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+31-XXX-XXXXXX",
                "contactType": "customer service",
                "availableLanguage": "English"
              },
              "sameAs": [
                "https://www.instagram.com/calaraoutdoor",
                "https://www.facebook.com/calaraoutdoor"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Teak Meubel Collecties",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Cala Teak Collection",
                      "description": "Mediterranean elegance with flowing curves and sculptural forms"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Product",
                      "name": "Azur Lounge Collection",
                      "description": "Modern lounge furniture for ultimate comfort"
                    }
                  }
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
              "itemListElement": [{
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://calara-outdoor.nl"
              }]
            })
          }}
        />
      </Head>

      <Header />
      <main>
        <Reveal><Hero /></Reveal>

        <Reveal>
          <section className="py-12 md:py-16 bg-gray-50">
            <div className="container">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-3 md:mb-4 text-gray-900">{t('home.whyCalaraTitle')}</h2>
                <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4 md:px-0">
                  {t('home.whyCalaraSubtitle')}
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                <div className="text-center">
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-gray-900">{t('home.uniqueTitle')}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {t('home.uniqueDescription')}
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-gray-900">{t('home.sustainableTitle')}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {t('home.sustainableDescription')}
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-gray-900">{t('home.personalTitle')}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {t('home.personalDescription')}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

  <Reveal>
  <section id="collection" className="py-12 md:py-16 relative">
    <div className="container">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-3 md:mb-4 text-gray-900">{t('home.collectionsTitle')}</h2>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-6 md:mb-8 px-4 md:px-0">
          {t('home.collectionsSubtitle')}
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-6 md:mb-8">
          <span className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-xs md:text-sm">Cala Teak</span>
          <span className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-xs md:text-sm">Coastline Stripe</span>
          <span className="px-3 md:px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-xs md:text-sm">Nordic Rope</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:gap-8">
        {['Cala Teak', 'Coastline Stripe', 'Nordic Rope'].map((collection, index) => (
          <Reveal key={collection}>
            <CollectionCard collection={collection} products={products} index={index} />
          </Reveal>
        ))}
      </div>
      <div className="text-center mt-8 md:mt-12">
        <Link href="/collectie" className="inline-flex items-center px-4 md:px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm md:text-base">
          {t('home.viewFullCollection')}
        </Link>
      </div>
    </div>

    {/* No navigation arrows on homepage - only on collection pages */}
  </section>
  </Reveal>

      <section className="py-12 md:py-16 bg-gray-900 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-4 md:mb-6">{t('home.interestedTitle')}</h2>
            <p className="text-sm md:text-base lg:text-lg text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto px-4 md:px-0">
              {t('home.interestedSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Link href="/collectie" className="inline-flex items-center justify-center px-4 md:px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors text-sm md:text-base">
                {t('home.viewCollectionBtn')}
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center px-4 md:px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-gray-900 transition-colors text-sm md:text-base">
                {t('home.getInTouchBtn')}
              </Link>
            </div>
          </div>
        </div>
      </section>
  {/* Testimonials removed to keep site minimal (collection + contact only) */}

      </main>
      <Footer />
    </div>
  )
}
