import PageCard from '@/components/PageCard'
import { getPages } from '@/lib/cosmic'

export const metadata = {
  title: 'Pages | Budget Inn Bellevue',
  description: 'Browse all pages from Budget Inn Bellevue.',
}

export default async function PagesIndex() {
  const pages = await getPages()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Pages</h1>
      <p className="text-gray-600 mb-10">Explore everything Budget Inn Bellevue has to offer.</p>

      {pages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page) => (
            <PageCard key={page.id} page={page} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No pages available yet.</p>
      )}
    </div>
  )
}