import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="font-mono text-accent text-sm mb-4">404</div>
          <h1 className="font-display font-bold text-white text-4xl mb-3">Page not found</h1>
          <p className="text-text-dim mb-8">This tool or page doesn&apos;t exist yet.</p>
          <div className="flex gap-3 justify-center">
            <Link
              href="/"
              className="bg-accent text-bg font-display font-bold px-6 py-3 rounded-xl hover:bg-accent-dim transition-all"
            >
              Go Home
            </Link>
            <Link
              href="/search?q="
              className="border border-border text-text-dim px-6 py-3 rounded-xl hover:text-white hover:border-accent/30 transition-all"
            >
              Browse Tools
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
