import Link from 'next/link'
import BlogCard from '@/components/BlogCard'
import { getBlogPosts, getCategories } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'Blog | Budget Inn Bellevue',
  description: 'News, tips, and updates from Budget Inn Bellevue.',
}

export default async function BlogIndex() {
  const [posts, categories] = await Promise.all([getBlogPosts(), getCategories()])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Blog</h1>
      <p className="text-gray-600 mb-8">News, tips, and updates.</p>

      {categories.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="inline-flex items-center rounded-full bg-gray-100 text-gray-700 px-4 py-2 text-sm font-medium hover:bg-brand-50 hover:text-brand-700 transition-colors"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          ))}
        </div>
      )}

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No blog posts available yet.</p>
      )}
    </div>
  )
}