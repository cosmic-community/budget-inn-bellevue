import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const siteName = getMetafieldValue(settings?.metadata?.site_name) || 'Budget Inn Bellevue'
  const footerText = getMetafieldValue(settings?.metadata?.footer_text)
  const contactEmail = getMetafieldValue(settings?.metadata?.contact_email)
  const social = settings?.metadata?.social_links
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-3">{siteName}</h3>
            {footerText && <p className="text-sm text-gray-400 leading-relaxed">{footerText}</p>}
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/pages" className="hover:text-white transition-colors">
                  Pages
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-3">Contact</h4>
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="text-sm hover:text-white transition-colors block mb-3"
              >
                {contactEmail}
              </a>
            )}
            {social && (
              <div className="flex gap-4 text-sm">
                {social.facebook && (
                  <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Facebook
                  </a>
                )}
                {social.instagram && (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Instagram
                  </a>
                )}
                {social.twitter && (
                  <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    Twitter
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-sm text-gray-500">
          © {year} {siteName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}