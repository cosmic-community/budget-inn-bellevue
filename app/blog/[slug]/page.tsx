// app/blog/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getBlogPost } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

interface BlogPostProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: `${getMetafieldValue(post.metadata?.title) || post.title} | Budget Inn Bellevue`,
    description: getMetafieldValue(post.metadata?.meta_description) || getMetafieldValue(post.metadata?.excerpt),
  }
}

export default async function SingleBlogPost({ params }: BlogPostProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const title = getMetafieldValue(post.metadata?.title) || post.title
  const featuredImage = post.metadata?.featured_image
  const content = getMetafieldValue(post.metadata?.content)
  const authorName = getMetafieldValue(post.metadata?.author_name)
  const publishDate = post.metadata?.publish_date
  const category = post.metadata?.category

  const formattedDate = publishDate
    ? new Date(publishDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/blog" className="text-brand-600 hover:text-brand-700 text-sm font-medium">
        ← Back to Blog
      </Link>

      <div className="mt-6 mb-6">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-flex items-center rounded-full bg-brand-50 text-brand-700 px-3 py-1 text-xs font-medium mb-4 hover:bg-brand-100 transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{title}</h1>
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          {authorName && <span>By {authorName}</span>}
          {authorName && formattedDate && <span>•</span>}
          {formattedDate && <span>{formattedDate}</span>}
        </div>
      </div>

      {featuredImage?.imgix_url && (
        <div className="mb-8 rounded-xl overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={title}
            width={800}
            height={450}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {content ? (
        <div
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : (
        <p className="text-gray-600">This post has no content yet.</p>
      )}
    </article>
  )
}