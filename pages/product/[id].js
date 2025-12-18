import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Reveal from '../../components/Reveal'
import { products } from '../../data/products'
import useTranslation from '../../hooks/useTranslation'

export default function ProductPage({ product }) {
  const { t } = useTranslation()
  return (
    <div>
      <Head>
        <title>{`${product.name} | ${product.collection} ${t('common.collection')} — Calara Outdoor Premium Teak ${t('common.material')}`}</title>
        <meta name="description" content={t('productMetaDescription', { productName: product.name, collectionName: product.collection, productDescription: product.description })} />
        <meta name="keywords" content={t('productMetaKeywords', { productName: product.name, collectionName: product.collection, collectionNameLower: product.collection.toLowerCase() })} />
        <meta name="author" content="Calara Outdoor" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href={`https://calara-outdoor.nl/product/${product.id}`} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="product" />
        <meta property="og:url" content={`https://calara-outdoor.nl/product/${product.id}`} />
        <meta property="og:title" content={t('productOgTitle', { productName: product.name, collectionName: product.collection })} />
        <meta property="og:description" content={t('productOgDescription', { productName: product.name, productDescription: product.description, collectionName: product.collection })} />
        <meta property="og:image" content={product.images?.[0] ? `https://calara-outdoor.nl${product.images[0]}` : `https://calara-outdoor.nl${product.image}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Calara Outdoor" />
        <meta property="og:locale" content="nl_NL" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${product.name} — Calara Outdoor`} />
        <meta name="twitter:description" content={`${product.name}: ${product.description}`} />
        <meta name="twitter:image" content={product.images?.[0] ? `https://calara-outdoor.nl${product.images[0]}` : `https://calara-outdoor.nl${product.image}`} />

        {/* Product Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": product.name,
              "description": product.description,
              "image": product.images || [product.image],
              "brand": {
                "@type": "Brand",
                "name": "Calara Outdoor"
              },
              "category": product.collection,
              "material": "Teak",
              "manufacturer": {
                "@type": "Organization",
                "name": "Calara Outdoor",
                "url": "https://calara-outdoor.nl"
              },
              "offers": {
                "@type": "Offer",
                "priceCurrency": "EUR",
                "availability": "https://schema.org/InStock",
                "seller": {
                  "@type": "Organization",
                  "name": "Calara Outdoor",
                  "url": "https://calara-outdoor.nl"
                },
                "priceValidUntil": new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5.0",
                "reviewCount": "50"
              },
              "additionalProperty": product.specs ? Object.entries(product.specs).map(([key, value]) => ({
                "@type": "PropertyValue",
                "name": key,
                "value": value
              })) : []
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
                  "name": "Collecties",
                  "item": "https://calara-outdoor.nl/collectie"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": product.collection,
                  "item": `https://calara-outdoor.nl/collectie/${product.collection.toLowerCase().replace(/\s+/g, '-')}`
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": product.name,
                  "item": `https://calara-outdoor.nl/product/${product.id}`
                }
              ]
            })
          }}
        />
      </Head>

      <Header />

      <main>
        <Reveal>
          <section className="py-20 bg-gradient-to-br from-white via-beige/20 to-gold/5">
            <div className="container">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Image */}
                  <div className="relative h-96 lg:h-[500px] bg-gray-100 rounded-3xl overflow-hidden card-shadow">
                    <Image
                      src={product.images?.[0] || product.image}
                      alt={product.name}
                      fill
                      style={{ objectFit: 'cover' }}
                      priority
                    />
                  </div>

                  {/* Details */}
                  <div className="space-y-8">
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-px bg-gold"></div>
                        <span className="text-gold text-sm font-medium uppercase tracking-wider">{t('common.productDetails')}</span>
                        <div className="w-8 h-px bg-gold"></div>
                      </div>
                      <h1 className="text-4xl md:text-5xl font-display mb-4 text-charcoal">{product.name}</h1>
                      <p className="text-gray-700 text-lg leading-relaxed">{product.description}</p>
                      {product.collection && (
                        <p className="text-gold font-medium mt-4 text-lg">{t('common.collection')}: {product.collection}</p>
                      )}
                    </div>

                    {product.specs && (
                      <div className="bg-beige/30 rounded-2xl p-6">
                        <h3 className="font-display text-xl mb-4 text-charcoal">{t('common.specifications')}</h3>
                        <dl className="space-y-3">
                          {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between py-2 border-b border-gray-200 last:border-b-0">
                              <dt className="font-medium text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</dt>
                              <dd className="text-gray-800 text-right font-medium">{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}

                    <div className="pt-6 border-t border-gray-200">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                          href={`/contact?product=${product.id}`}
                          className="btn-primary flex-1 text-center py-4 text-lg"
                        >
                          {t('common.requestQuote')}
                        </Link>
                        <Link
                          href="/collectie"
                          className="btn-ghost flex-1 text-center py-4 text-lg border-2 border-gold/30 hover:border-gold/60"
                        >
                          {t('common.backToCollection')}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Image Gallery */}
        {product.images && product.images.length > 1 && (
          <Reveal>
            <section className="py-16 bg-gray-50">
              <div className="container">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-2xl md:text-3xl font-display mb-8 text-center text-charcoal">{t('common.productImages')}</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {product.images.map((img, index) => (
                      <div key={index} className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={img}
                          alt={`${product.name} - afbeelding ${index + 1}`}
                          fill
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* Related Products */}
        {product.collection && (
          <Reveal>
            <section className="py-20 bg-white">
              <div className="container">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-display mb-4 text-charcoal">{t('common.moreFromCollection', { collectionName: product.collection })}</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">{t('common.discoverOtherPieces')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products
                    .filter(p => p.collection === product.collection && p.id !== product.id)
                    .slice(0, 3)
                    .map(relatedProduct => (
                      <article key={relatedProduct.id} className="bg-white rounded-3xl overflow-hidden card-shadow card-accent group hover:scale-105 transition-transform duration-300">
                        <Link href={`/product/${relatedProduct.id}`} className="block">
                          <div className="relative w-full h-64 group overflow-hidden">
                            <Image
                              src={relatedProduct.images?.[0] || relatedProduct.image}
                              alt={relatedProduct.name}
                              fill
                              style={{objectFit: 'cover'}}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                          <div className="p-6">
                            <h3 className="font-display text-xl mb-2 group-hover:text-gold transition-colors">{relatedProduct.name}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{relatedProduct.description}</p>
                          </div>
                        </Link>
                      </article>
                    ))}
                </div>
                <div className="text-center mt-12">
                  <Link href="/collectie" className="btn-ghost text-lg px-8 py-4">{t('common.viewFullCollection')}</Link>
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
  const paths = []

  // Generate paths for all locales
  const locales = ['en', 'nl']
  products.forEach(product => {
    locales.forEach(locale => {
      paths.push({
        params: { id: product.id.toString() },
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
  const product = products.find(p => p.id.toString() === params.id)

  if (!product) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      product
    }
  }
}
