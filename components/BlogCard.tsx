import Link from 'next/link'
import type { BlogPost } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface BlogCardProps {
  post: BlogPost
}

export default function BlogCard({ post }: BlogCardProps) {
  if (!post) return null

  const title = getMetafieldValue(post.metadata?.title) || post.title
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const featuredImage = post.metadata?.featured_image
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
    <article className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="aspect-[16/9] overflow-hidden bg-gray-100">
          {featuredImage?.imgix_url ? (
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={title}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl text-gray-300">📝</div>
          )}
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-grow">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-flex self-start items-center rounded-full bg-brand-50 text-brand-700 px-3 py-1 text-xs font-medium mb-3 hover:bg-brand-100 transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
            {title}
          </h3>
        </Link>
        {excerpt && <p className="mt-2 text-sm text-gray-600 line-clamp-3 flex-grow">{excerpt}</p>}
        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
          {authorName && <span>{authorName}</span>}
          {authorName && formattedDate && <span>•</span>}
          {formattedDate && <span>{formattedDate}</span>}
        </div>
      </div>
    </article>
  )
}