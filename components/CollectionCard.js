import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import useTranslation from '../hooks/useTranslation'

export default function CollectionCard({ collection, products, index }) {
  const router = useRouter()
  const { t, locale } = useTranslation()

  // Get the first product image from this collection as representative
  const representativeProduct = products.find(p => p.collection === collection)
  const image = representativeProduct?.images?.[0] || representativeProduct?.image

  const isReversed = index % 2 === 1

  // Get the appropriate description key based on collection name
  const getDescriptionKey = (collectionName) => {
    switch (collectionName) {
      case 'Cala Teak':
        return 'collections.calaTeakDescription'
      case 'Coastline Stripe':
        return 'collections.coastlineStripeDescription'
      case 'Nordic Rope':
        return 'collections.nordicRopeDescription'
      case 'Monaco Block':
        return 'collections.monacoBlockDescription'
      case 'Azur Lounge':
        return 'collections.azurLoungeDescription'
      case 'Opus Round':
        return 'collections.opusRoundDescription'
      case 'Ventura Slat':
        return 'collections.venturaSlatDescription'
      default:
        return 'collections.calaTeakDescription' // fallback
    }
  }

  return (
    <Link href="/collectie" className="block group">
      <article className="bg-white rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300" key={`${collection}-${locale}`}>
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-4 md:p-6 ${isReversed ? 'md:grid-flow-col-dense' : ''}`}>
          <div className={`relative w-full h-48 sm:h-56 md:h-64 group overflow-hidden rounded-lg ${isReversed ? 'md:col-start-2' : ''}`}>
            <Image
              src={image}
              alt={t('common.collectionImageAlt', { collectionName: collection })}
              fill
              style={{objectFit: 'contain'}}
              loading="lazy"
            />
          </div>
          <div className={`flex flex-col justify-center ${isReversed ? 'md:col-start-1' : ''}`}>
            <h3 className="font-display text-xl md:text-2xl mb-3 md:mb-4 text-gray-900 group-hover:text-gold transition-colors">{collection}</h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 md:mb-0">
              {t(getDescriptionKey(collection))}
            </p>
            <Link href="/collectie" className="btn-primary inline-block w-fit text-sm md:text-base mt-4 md:mt-6">
              {t('common.viewCollection')}
            </Link>
          </div>
        </div>
      </article>
    </Link>
  )
}
