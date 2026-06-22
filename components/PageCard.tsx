import Link from 'next/link'
import type { Page } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PageCardProps {
  page: Page
}

export default function PageCard({ page }: PageCardProps) {
  if (!page) return null

  const title = getMetafieldValue(page.metadata?.page_title) || page.title
  const heroImage = page.metadata?.hero_image
  const metaDescription = getMetafieldValue(page.metadata?.meta_description)

  return (
    <Link
      href={`/pages/${page.slug}`}
      className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="aspect-[16/9] overflow-hidden bg-gray-100">
        {heroImage?.imgix_url ? (
          <img
            src={`${heroImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl text-gray-300">📄</div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
          {title}
        </h3>
        {metaDescription && (
          <p className="mt-2 text-sm text-gray-600 line-clamp-2">{metaDescription}</p>
        )}
      </div>
    </Link>
  )
}