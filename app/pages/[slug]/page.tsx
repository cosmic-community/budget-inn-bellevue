// app/pages/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getPage } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) {
    return { title: 'Page Not Found' }
  }

  return {
    title: getMetafieldValue(page.metadata?.meta_title) || page.title,
    description: getMetafieldValue(page.metadata?.meta_description),
  }
}

export default async function SinglePage({ params }: PageProps) {
  const { slug } = await params
  const page = await getPage(slug)

  if (!page) {
    notFound()
  }

  const title = getMetafieldValue(page.metadata?.page_title) || page.title
  const heroImage = page.metadata?.hero_image
  const content = getMetafieldValue(page.metadata?.content)

  return (
    <article>
      {heroImage?.imgix_url && (
        <div className="relative h-64 md:h-96 overflow-hidden">
          <img
            src={`${heroImage.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={1200}
            height={400}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
              <h1 className="text-3xl md:text-5xl font-bold text-white">{title}</h1>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!heroImage?.imgix_url && (
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{title}</h1>
        )}
        {content ? (
          <div
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-gray-600">This page has no content yet.</p>
        )}
      </div>
    </article>
  )
}