import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-bg font-display font-bold text-xs">TF</span>
              </div>
              <span className="font-display font-bold text-white">ToolFlow</span>
            </div>
            <p className="text-sm text-muted max-w-xs leading-relaxed">
              The AI-powered tool recommendation engine. Type what you want to do, we find the best tools.
            </p>
            <p className="text-xs text-muted/60 mt-3">
              Links on this site may be affiliate links. We earn a commission at no extra cost to you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <div className="font-display font-semibold text-white mb-3">Categories</div>
              <div className="space-y-2">
                {FOOTER_CATS.map((c) => (
                  <Link key={c.href} href={c.href} className="block text-muted hover:text-white transition-colors">
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="font-display font-semibold text-white mb-3">Company</div>
              <div className="space-y-2">
                <Link href="/" className="block text-muted hover:text-white transition-colors">About</Link>
                <Link href="/" className="block text-muted hover:text-white transition-colors">Submit a Tool</Link>
                <Link href="/" className="block text-muted hover:text-white transition-colors">Advertise</Link>
                <Link href="/" className="block text-muted hover:text-white transition-colors">Privacy Policy</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">© 2024 ToolFlow. All rights reserved.</p>
          <p className="text-xs text-muted font-mono">Made with ❤️ for AI explorers</p>
        </div>
      </div>
    </footer>
  )
}

const FOOTER_CATS = [
  { label: 'Video Tools', href: '/search?q=create videos' },
  { label: 'Writing Tools', href: '/search?q=writing' },
  { label: 'Design Tools', href: '/search?q=design' },
  { label: 'Coding Tools', href: '/search?q=coding' },
  { label: 'Productivity', href: '/search?q=productivity' },
  { label: 'Audio Tools', href: '/search?q=audio' },
]
