'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-bg/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-bg font-display font-bold text-sm">TF</span>
            </div>
            <span className="font-display font-bold text-white text-lg tracking-tight">
              ToolFlow
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink href="/" current={pathname === '/'}>Home</NavLink>
            <NavLink href="/search?q=writing" current={false}>Writing</NavLink>
            <NavLink href="/search?q=design" current={false}>Design</NavLink>
            <NavLink href="/search?q=video" current={false}>Video</NavLink>
            <NavLink href="/search?q=coding" current={false}>Coding</NavLink>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm text-text-dim hover:text-white transition-colors"
            >
              <span className="font-mono text-xs text-accent">→</span>
              Submit a Tool
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, children, current }: { href: string; children: React.ReactNode; current: boolean }) {
  return (
    <Link
      href={href}
      className={`px-3 py-1.5 rounded-lg text-sm font-body transition-colors ${
        current
          ? 'text-white bg-subtle'
          : 'text-muted hover:text-white hover:bg-subtle/60'
      }`}
    >
      {children}
    </Link>
  )
}
