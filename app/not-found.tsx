import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <div className="text-6xl mb-6">🏨</div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-gray-600 mb-8">
        Sorry, we couldn&apos;t find the page you were looking for.
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-md bg-brand-600 px-6 py-3 text-white font-medium hover:bg-brand-700 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}