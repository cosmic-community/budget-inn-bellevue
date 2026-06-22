// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import { getCategory, getBlogPostsByCategory } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  return {
    title: `${getMetafieldValue(category.metadata?.name) || category.title} | Budget Inn Bellevue`,
    description: getMetafieldValue(category.metadata?.description),
  }
}

export default async function CategoryPage({ params }: CategoryProps) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const posts = await getBlogPostsByCategory(category.id)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/blog" className="text-brand-600 hover:text-brand-700 text-sm font-medium">
        ← Back to Blog
      </Link>

      <h1 className="mt-6 text-4xl font-bold text-gray-900 mb-2">{name}</h1>
      {description && <p className="text-gray-600 mb-10">{description}</p>}

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No posts in this category yet.</p>
      )}
    </div>
  )
}