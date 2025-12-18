import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import useTranslation from '../hooks/useTranslation'

export default function Collectie() {
  const { t } = useTranslation()
  
  // Get the appropriate description key based on collection name
  const getCollectionDescription = (collectionName) => {
    switch (collectionName) {
      case 'Cala Teak':
        return t('collections.calaTeakDescription')
      case 'Coastline Stripe':
        return t('collections.coastlineStripeDescription')
      case 'Nordic Rope':
        return t('collections.nordicRopeDescription')
      case 'Monaco Block':
        return t('collections.monacoBlockDescription')
      case 'Azur Lounge':
        return t('collections.azurLoungeDescription')
      case 'Opus Round':
        return t('collections.opusRoundDescription')
      case 'Ventura Slat':
        return t('collections.venturaSlatDescription')
      default:
        return t('collections.defaultCollectionDescription')
    }
  }
  // Group products by collection
  const collections = products.reduce((acc, product) => {
    if (!acc[product.collection]) {
      acc[product.collection] = []
    }
    acc[product.collection].push(product)
    return acc
  }, {})

  return (
    <>
      <Head>
        <title>{t('seo.collectionsTitle')}</title>
        <meta name="description" content={t('seo.collectionsDescription')} />
        <meta name="keywords" content="teak collections, outdoor furniture collections, Cala Teak, Azur Lounge, Monaco Block, Coastline Stripe, Nordic Rope, Opus Round, Ventura Slat, premium collections, villa furniture, resort furniture" />
        <meta name="author" content="Calara Outdoor" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href="https://calara-outdoor.nl/collectie" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://calara-outdoor.nl/collectie" />
        <meta property="og:title" content={t('seo.collectionsOgTitle')} />
        <meta property="og:description" content={t('seo.collectionsOgDescription')} />
        <meta property="og:image" content="https://calara-outdoor.nl/images/hero.jpg" />
        <meta property="og:site_name" content="Calara Outdoor" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('seo.collectionsTwitterTitle')} />
        <meta name="twitter:description" content={t('seo.collectionsTwitterDescription')} />
        <meta name="twitter:image" content="https://calara-outdoor.nl/images/hero.jpg" />

        {/* Structured Data for Collections */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "name": t('seo.collectionsStructuredName'),
              "description": t('seo.collectionsStructuredDescription'),
              "url": "https://calara-outdoor.nl/collectie",
              "mainEntity": {
                "@type": "ItemList",
                "name": t('seo.collectionsStructuredItemName'),
                "numberOfItems": Object.keys(collections).length,
                "itemListElement": Object.keys(collections).map((collectionName, index) => ({
                  "@type": "Product",
                  "position": index + 1,
                  "name": collectionName,
                  "url": `https://calara-outdoor.nl/collectie/${collectionName.toLowerCase().replace(/\s+/g, '-')}`,
                  "description": collections[collectionName][0]?.collectionDescription || t('common.defaultCollectionDescription'),
                  "image": collections[collectionName][0]?.images?.[0] || collections[collectionName][0]?.image,
                  "brand": {
                    "@type": "Brand",
                    "name": "Calara Outdoor"
                  },
                  "offers": {
                    "@type": "AggregateOffer",
                    "priceCurrency": "EUR",
                    "availability": "https://schema.org/InStock"
                  }
                }))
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
                  "name": t('common.collections'),
                  "item": "https://calara-outdoor.nl/collectie"
                }
              ]
            })
          }}
        />
      </Head>

      <Header />

      <main>
        <section className="py-16 bg-beige/30">
          <div className="container">
            <div className="text-center mb-16">
              <h1 className="hero-title font-display mb-6">{t('home.collectionsTitle')}</h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                {t('home.collectionsSubtitle')}
              </p>
            </div>

            {Object.entries(collections).map(([collectionName, collectionProducts]) => (
              <div key={collectionName} className="mb-12 md:mb-20">
                <div className="bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-lg">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 p-6 md:p-8">
                    <div className="lg:col-span-2">
                      <div className="relative w-full h-64 md:h-96 group overflow-hidden bg-gray-50 flex items-center justify-center rounded-lg">
                        <Image
                          src={collectionProducts[0]?.images?.[0] || collectionProducts[0]?.image}
                          alt={t('common.collectionImageAlt', { collectionName })}
                          fill
                          style={{objectFit: 'contain'}}
                          className="p-4 md:p-6"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center lg:col-span-1">
                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-4 md:mb-6 text-gray-900">
                        {collectionName}
                      </h2>
                      <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
                        {getCollectionDescription(collectionName)}
                      </p>
                      <Link
                        href={`/collectie/${collectionName.toLowerCase().replace(/\s+/g, '-')}`}
                        className="btn-primary inline-block w-fit text-sm md:text-base"
                      >
                        {t('common.viewCollectionBtn')}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="text-center">
              <div className="bg-white rounded-3xl p-8 card-shadow max-w-2xl mx-auto">
                <h2 className="text-2xl font-display mb-4">{t('seo.customWorkTitle')}</h2>
                <p className="text-gray-600 mb-6">
                  {t('seo.customWorkDescription')}
                </p>
                <Link href="/contact" className="btn-primary">{t('seo.scheduleAppointment')}</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
