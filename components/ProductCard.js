import Image from 'next/image'
import Link from 'next/link'
import useTranslation from '../hooks/useTranslation'

export default function ProductCard({ product }) {
  const { t } = useTranslation()
  return (
    <div className="group cursor-pointer relative">
      <article className="bg-white rounded-3xl overflow-hidden card-shadow card-accent group-hover:scale-105 transition-transform duration-300 relative">
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative w-full h-80 group overflow-hidden bg-gray-50 flex items-center justify-center">
            <Image src={product.images?.[0] || product.image} alt={t('common.productImageAlt', { productName: product.name, collectionName: product.collection })} fill style={{objectFit: 'contain'}} className="p-4" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </Link>
        <div className="absolute bottom-4 left-4 right-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <Link href={`/contact?product=${product.id}`} className="btn-primary w-full text-center block shadow-lg">{t('common.requestQuote')}</Link>
        </div>
      </article>
      <div className="mt-4 px-2">
        <h3 className="font-display text-xl mb-2 group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="text-gray-600 mb-3 leading-relaxed text-sm">{product.description}</p>
        <div className="flex items-center justify-between">
          <Link href={`/product/${product.id}`} className="text-gold hover:text-teak-dark font-medium transition-colors text-sm">
            {t('common.moreDetails')}
          </Link>
          <div className="text-xs text-gray-400 uppercase tracking-wide">{t('common.premiumTeak')}</div>
        </div>
      </div>
    </div>
  )
}
