import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeaderProps {
  settings: SiteSettings | null
}

export default function Header({ settings }: HeaderProps) {
  const siteName = getMetafieldValue(settings?.metadata?.site_name) || 'Budget Inn Bellevue'
  const logo = settings?.metadata?.logo

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            {logo?.imgix_url ? (
              <img
                src={`${logo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={siteName}
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
              />
            ) : (
              <span className="text-2xl">🏨</span>
            )}
            <span className="font-semibold text-lg text-gray-900">{siteName}</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="text-gray-600 hover:text-brand-600 transition-colors">
              Home
            </Link>
            <Link href="/pages" className="text-gray-600 hover:text-brand-600 transition-colors">
              Pages
            </Link>
            <Link href="/blog" className="text-gray-600 hover:text-brand-600 transition-colors">
              Blog
            </Link>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center rounded-md bg-brand-600 px-4 py-2 text-white hover:bg-brand-700 transition-colors"
            >
              Latest Updates
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}