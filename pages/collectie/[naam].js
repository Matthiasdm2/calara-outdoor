import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import CollectionNavigation from '../../components/CollectionNavigation'
import { products } from '../../data/products'
import useTranslation from '../../hooks/useTranslation'

export default function CollectionPage({ collectionName, collectionProducts, collectionDescription }) {
  const { t } = useTranslation()
  return (
    <div>
      <Head>
        <title>{t('collectionTitle', { collectionName })}</title>
        <meta name="description" content={t('collectionDescription', { collectionName, collectionDescription, productCount: collectionProducts.length })} />
        <meta name="keywords" content={`${collectionName}, teak furniture, ${collectionName.toLowerCase()} collection, premium outdoor furniture, luxury garden furniture, handcrafted teak, ${collectionName} design, villa furniture, resort furniture`} />
        <meta name="author" content="Calara Outdoor" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={`https://calara-outdoor.nl/collectie/${collectionName.toLowerCase().replace(/\s+/g, '-')}`} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://calara-outdoor.nl/collectie/${collectionName.toLowerCase().replace(/\s+/g, '-')}`} />
        <meta property="og:title" content={t('collectionOgTitle', { collectionName })} />
        <meta property="og:description" content={t('collectionOgDescription', { collectionName, collectionDescription, productCount: collectionProducts.length })} />
        <meta property="og:image" content={collectionProducts[0]?.images?.[0] ? `https://calara-outdoor.nl${collectionProducts[0].images[0]}` : "https://calara-outdoor.nl/images/hero.jpg"} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Calara Outdoor" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${collectionName} Collection | Calara Outdoor`} />
        <meta name="twitter:description" content={t('collectionTwitterDescription', { collectionName, collectionDescription })} />
        <meta name="twitter:image" content={collectionProducts[0]?.images?.[0] ? `https://calara-outdoor.nl${collectionProducts[0].images[0]}` : "https://calara-outdoor.nl/images/hero.jpg"} />

        {/* Structured Data for Collection */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "name": `${collectionName} Collection`,
              "description": collectionDescription,
              "url": `https://calara-outdoor.nl/collectie/${collectionName.toLowerCase().replace(/\s+/g, '-')}`,
              "mainEntity": {
                "@type": "ItemList",
                "name": `${collectionName} Products`,
                "numberOfItems": collectionProducts.length,
                "itemListElement": collectionProducts.map((product, index) => ({
                  "@type": "Product",
                  "position": index + 1,
                  "name": product.name,
                  "url": `https://calara-outdoor.nl/product/${product.id}`,
                  "image": product.images?.[0] || product.image,
                  "description": product.description,
                  "brand": {
                    "@type": "Brand",
                    "name": "Calara Outdoor"
                  },
                  "category": collectionName,
                  "material": "Teak",
                  "offers": {
                    "@type": "Offer",
                    "priceCurrency": "EUR",
                    "availability": "https://schema.org/InStock",
                    "seller": {
                      "@type": "Organization",
                      "name": "Calara Outdoor"
                    }
                  }
                }))
              },
              "breadcrumb": {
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
                    "name": "Collections",
                    "item": "https://calara-outdoor.nl/collectie"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": collectionName,
                    "item": `https://calara-outdoor.nl/collectie/${collectionName.toLowerCase().replace(/\s+/g, '-')}`
                  }
                ]
              }
            })
          }}
        />
      </Head>

      <Header />

      <main>
        <Reveal>
          <section className="py-12 md:py-20 bg-gradient-to-br from-white via-beige/20 to-gold/5">
            <div className="container">
              <div className="max-w-6xl mx-auto text-center">
                <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
                  <div className="w-8 md:w-12 h-px bg-gold"></div>
                  <span className="text-gold text-xs md:text-sm font-medium uppercase tracking-wider">Collection</span>
                  <div className="w-8 md:w-12 h-px bg-gold"></div>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-display mb-4 md:mb-6 text-charcoal">
                  {collectionName}
                </h1>
                <p className="text-sm md:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 md:px-0">
                  {collectionDescription}
                </p>
                <div className="mt-6 md:mt-8">
                  <Link href="/collectie" className="btn-ghost text-sm md:text-lg px-6 md:px-8 py-3 md:py-4">
                    ← {t('common.backToCollections')}
                  </Link>
                </div>
              </div>
            </div>

            {/* Collection Navigation positioned at edges */}
            <CollectionNavigation currentCollection={collectionName} />
          </section>
        </Reveal>

        {/* Coastline Stripe Image Gallery */}
        {collectionName === 'Coastline Stripe' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-display mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[
                      'coastlinestripe1.png',
                      'coastlinestripe2.png',
                      'coastlinestripe3.png',
                      'coastlinestripe4.png',
                      'coastlinestripe5.png',
                      'coastlinestripe6.png',
                      'coastlinestripe7.png',
                      'coastlinestripe8.png'
                    ].map((imageName, index) => (
                      <div key={imageName} className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={`/images/${imageName}`}
                          alt={`Coastline Stripe collectie afbeelding ${index + 1}`}
                          fill
                          style={{objectFit: 'contain'}}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Cala Teak Image Gallery */}
        {collectionName === 'Cala Teak' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-display mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {['cala1', 'cala2', 'cala3', 'cala4', 'cala5', 'cala6'].map((imageName) => (
                      <div key={imageName} className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={`/images/${imageName}.png`}
                          alt={`Cala Teak ${imageName}`}
                          fill
                          style={{objectFit: 'contain'}}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Nordic Rope Image Gallery */}
        {collectionName === 'Nordic Rope' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-3 md:mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto px-4 md:px-0">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[
                      { name: 'nordic rope1', ext: 'jpg' },
                      { name: 'nordicrope2', ext: 'jpg' },
                      { name: 'nordicrope3', ext: 'jpg' },
                      { name: 'nordicrope4', ext: 'jpg' },
                      { name: 'nordicrope5', ext: 'jpg' },
                      { name: 'nordicrope6', ext: 'jpg' },
                      { name: 'nordicrope7', ext: 'jpg' },
                      { name: 'nordicrope8', ext: 'jpg' }
                    ].map((image, index) => (
                      <div key={image.name} className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={`/images/${image.name}.${image.ext}`}
                          alt={`Nordic Rope collectie afbeelding ${index + 1}`}
                          fill
                          style={{objectFit: 'contain'}}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Azur Lounge Image Gallery */}
        {collectionName === 'Azur Lounge' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-display mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[
                      'azurlounge1',
                      'azurlounge2',
                      'azurlounge3',
                      'azurlounge4',
                      'azurlounge5',
                      'azurlounge6',
                      'azurlounge7',
                      'azurlounge8',
                      'azurlounge9',
                      'azurlounge10',
                      'azurlounge11'
                    ].map((imageName, index) => (
                      <div key={imageName} className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={`/images/${imageName}.jpg`}
                          alt={`Azur Lounge collectie afbeelding ${index + 1}`}
                          fill
                          style={{objectFit: 'contain'}}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Monaco Block Image Gallery */}
        {collectionName === 'Monaco Block' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-display mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[
                      'monacoblock1',
                      'monaco-block2',
                      'monaco-block3',
                      'monaco-block4',
                      'monaco-block5',
                      'monaco-block6'
                    ].map((imageName, index) => (
                      <div key={imageName} className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={`/images/${imageName}.jpg`}
                          alt={`Monaco Block collectie afbeelding ${index + 1}`}
                          fill
                          style={{objectFit: 'contain'}}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Opus Round Image Gallery */}
        {collectionName === 'Opus Round' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-3 md:mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto px-4 md:px-0">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    <div className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <Image
                        src="/images/opus-round.png"
                        alt="Opus Round collectie afbeelding"
                        fill
                        style={{objectFit: 'contain'}}
                        className="hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Ventura Slat Image Gallery */}
        {collectionName === 'Ventura Slat' && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-display mb-3 md:mb-4 text-charcoal">
                      Collection Images
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto px-4 md:px-0">
                      Discover the beautiful designs from the {collectionName} collection
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[
                      'Venturaslat.png',
                      'Venturaslat2.png',
                      'Venturaslat3.png',
                      'Venturaslat4.png',
                      'Venturaslat5.png',
                      'Venturaslat6.png',
                      'Venturaslat7.png',
                      'Venturaslat8.png',
                      'Venturaslat9.png'
                    ].map((imageName, index) => (
                      <div key={imageName} className="relative w-full h-96 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                          src={`/images/${imageName}`}
                          alt={`Ventura Slat collectie afbeelding ${index + 1}`}
                          fill
                          style={{objectFit: 'contain'}}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

      </main>

      <Footer />
    </div>
  )
}

export async function getStaticPaths() {
  // Get unique collection names
  const collections = [...new Set(products.map(product => product.collection).filter(Boolean))]

  const paths = []

  // Generate paths for all locales
  const locales = ['en', 'nl']
  collections.forEach(collectionName => {
    locales.forEach(locale => {
      paths.push({
        params: { naam: collectionName.toLowerCase().replace(/\s+/g, '-') },
        locale
      })
    })
  })

  return {
    paths,
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const slug = params.naam
  const collectionName = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) // Convert slug back to title case
  
  const collectionProducts = products.filter(product => product.collection === collectionName)

  if (collectionProducts.length === 0) {
    return {
      notFound: true
    }
  }

  // Get collection description from translations
  const getCollectionDescription = (collectionName) => {
    switch (collectionName) {
      case 'Cala Teak':
        return 'Ontdek onze Cala Teak collectie, geïnspireerd op het mediterrane kustleven. Met vloeiende lijnen en sculpturale vormen brengt deze collectie de warme, ontspannen sfeer van handgemaakt teak meubilair naar buitenruimtes met tijdloze ambachtelijke kwaliteit en elegante vakmanschap.'
      case 'Coastline Stripe':
        return 'Verken onze Coastline Stripe collectie die nautische traditie combineert met moderne architectuur. De karakteristieke verticale latten creëren prachtige schaduwpatronen en een tijdloze esthetiek die perfect past bij hedendaagse buitenruimtes en kustomgevingen.'
      case 'Nordic Rope':
        return 'Ervaar onze Nordic Rope collectie, die Scandinavische eenvoud verenigt met ambachtelijke vakmanschap. De kenmerkende touwweving gecombineerd met licht teak creëert een gezellige, natuurlijke sfeer die warmte en textuur brengt naar moderne buitenomgevingen.'
      case 'Monaco Block':
        return 'Ontdek onze Monaco Block collectie, die krachtige elegantie vertegenwoordigt met massieve blokpoten en brede, stabiele oppervlakken. Deze collectie straalt luxe en duurzaamheid uit, perfect voor het creëren van gedurfde architecturale statements in premium buitenruimtes.'
      case 'Azur Lounge':
        return 'Verken onze Azur Lounge collectie, die serene eenvoud belichaamt met strakke lijnen en natuurlijke materialen. Deze minimalistische collectie creëert een kalmerende sfeer met comfortabele, eigentijdse zitplaatsen ontworpen voor ontspanning en verfijnde buitenleven.'
      case 'Opus Round':
        return 'Ervaar onze Opus Round collectie, een sculpturaal kunstwerk in teak met vloeiende organische curves. Deze collectie creëert een warme, uitnodigende sfeer door ronde vormen en uitzonderlijke vakmanschap, waardoor artistieke elegantie wordt gebracht naar tuin- en patio ruimtes.'
      case 'Ventura Slat':
        return 'Ontdek onze Ventura Slat collectie, die ritme en elegantie creëert met verticale teak latten. Deze moderne collectie brengt structuur en architecturale verfijning naar buitenruimtes, met zowel privacy als esthetische aantrekkingskracht in hedendaagse ontwerpen.'
      default:
        return 'Ambachtelijke teakmeubels met tijdloze elegantie'
    }
  }

  const collectionDescription = getCollectionDescription(collectionName)

  return {
    props: {
      collectionName,
      collectionProducts,
      collectionDescription
    }
  }
}
