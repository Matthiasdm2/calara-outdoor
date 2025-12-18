import Link from 'next/link'
import useTranslation from '../hooks/useTranslation'

const CollectionNavigation = ({ currentCollection }) => {
  const { t } = useTranslation()

  // Define the collection order
  const collections = [
    'Cala Teak',
    'Coastline Stripe',
    'Nordic Rope',
    'Monaco Block',
    'Azur Lounge',
    'Opus Round',
    'Ventura Slat'
  ]

  const currentIndex = collections.indexOf(currentCollection)

  if (currentIndex === -1) return null

  const prevCollection = currentIndex > 0 ? collections[currentIndex - 1] : null
  const nextCollection = currentIndex < collections.length - 1 ? collections[currentIndex + 1] : null

  const getCollectionSlug = (name) => name.toLowerCase().replace(/\s+/g, '-')

  return (
    <>
      {/* Collection Navigation positioned at left and right edges with collection names */}
      {prevCollection && (
        <div className="fixed top-20 left-8 z-50">
          <Link
            href={`/collectie/${getCollectionSlug(prevCollection)}`}
            className="group flex items-center gap-2 text-gold hover:text-gold-dark transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium hidden sm:inline">{prevCollection}</span>
          </Link>
        </div>
      )}
      {nextCollection && (
        <div className="fixed top-20 right-8 z-50">
          <Link
            href={`/collectie/${getCollectionSlug(nextCollection)}`}
            className="group flex items-center gap-2 text-gold hover:text-gold-dark transition-colors duration-300"
          >
            <span className="text-sm font-medium hidden sm:inline">{nextCollection}</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </>
  )
}

export default CollectionNavigation
