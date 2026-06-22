import Link from 'next/link'
import Hero from '@/components/Hero'
import PageCard from '@/components/PageCard'
import BlogCard from '@/components/BlogCard'
import { getSiteSettings, getPages, getBlogPosts } from '@/lib/cosmic'

export default async function HomePage() {
  const [settings, pages, posts] = await Promise.all([
    getSiteSettings(),
    getPages(),
    getBlogPosts(),
  ])

  const featuredPages = pages.slice(0, 3)
  const latestPosts = posts.slice(0, 3)

  return (
    <>
      <Hero settings={settings} />

      {featuredPages.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Explore Our Pages</h2>
              <p className="mt-2 text-gray-600">Learn more about what we offer.</p>
            </div>
            <Link href="/pages" className="text-brand-600 hover:text-brand-700 font-medium text-sm">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPages.map((page) => (
              <PageCard key={page.id} page={page} />
            ))}
          </div>
        </section>
      )}

      {latestPosts.length > 0 && (
        <section className="bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Latest from the Blog</h2>
                <p className="mt-2 text-gray-600">News, tips, and updates.</p>
              </div>
              <Link href="/blog" className="text-brand-600 hover:text-brand-700 font-medium text-sm">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredPages.length === 0 && latestPosts.length === 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-gray-600">No content yet. Add pages and blog posts in your Cosmic bucket to see them here.</p>
        </section>
      )}
    </>
  )
}