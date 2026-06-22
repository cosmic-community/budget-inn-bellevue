import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  settings: SiteSettings | null
}

export default function Hero({ settings }: HeroProps) {
  const siteName = getMetafieldValue(settings?.metadata?.site_name) || 'Budget Inn Bellevue'
  const tagline =
    getMetafieldValue(settings?.metadata?.tagline) ||
    'Comfortable, affordable lodging in the heart of Bellevue.'

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://imgix.cosmicjs.com/0840f9e0-6e49-11f1-a7b1-a329933c1eaf-autopilot-photo-1486312338219-ce68d2c6f44d-1782139537528.jpeg?w=2400&h=1200&fit=crop&auto=format,compress"
          alt={siteName}
          className="w-full h-full object-cover"
          width={1200}
          height={600}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">{siteName}</h1>
          <p className="mt-5 text-lg md:text-xl text-gray-200">{tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/pages"
              className="inline-flex items-center rounded-md bg-brand-600 px-6 py-3 text-white font-medium hover:bg-brand-700 transition-colors"
            >
              Explore Our Pages
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center rounded-md bg-white/10 backdrop-blur px-6 py-3 text-white font-medium hover:bg-white/20 transition-colors border border-white/30"
            >
              Read the Blog
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}