import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getToolBySlug, tools } from '@/data/tools'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ToolCard from '@/components/ToolCard'

interface ToolPageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }))
}

export function generateMetadata({ params }: ToolPageProps): Metadata {
  const tool = getToolBySlug(params.slug)
  if (!tool) return { title: 'Tool Not Found | ToolFlow' }

  return {
    title: `${tool.name} Review — ${tool.tagline} | ToolFlow`,
    description: `${tool.description} Pricing: ${tool.pricing}. Find out if ${tool.name} is the right tool for you.`,
    keywords: [...tool.tags, tool.name, tool.category, 'AI tool', 'review'],
    openGraph: {
      title: `${tool.name} — ${tool.tagline}`,
      description: tool.description,
    },
  }
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  video:       { bg: 'bg-rose-400/10',    text: 'text-rose-400',    border: 'border-rose-400/20' },
  writing:     { bg: 'bg-sky-400/10',     text: 'text-sky-400',     border: 'border-sky-400/20' },
  design:      { bg: 'bg-violet-400/10',  text: 'text-violet-400',  border: 'border-violet-400/20' },
  coding:      { bg: 'bg-emerald-400/10', text: 'text-emerald-400', border: 'border-emerald-400/20' },
  productivity:{ bg: 'bg-amber-400/10',   text: 'text-amber-400',   border: 'border-amber-400/20' },
  audio:       { bg: 'bg-pink-400/10',    text: 'text-pink-400',    border: 'border-pink-400/20' },
  research:    { bg: 'bg-cyan-400/10',    text: 'text-cyan-400',    border: 'border-cyan-400/20' },
  marketing:   { bg: 'bg-orange-400/10',  text: 'text-orange-400',  border: 'border-orange-400/20' },
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug)
  if (!tool) notFound()

  const colors = categoryColors[tool.category] || categoryColors.productivity
  const relatedTools = tools
    .filter((t) => t.slug !== tool.slug && t.category === tool.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted font-mono mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/search?q=${tool.category}`} className="hover:text-white transition-colors capitalize">
            {tool.category}
          </Link>
          <span>/</span>
          <span className="text-text-dim">{tool.name}</span>
        </nav>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Hero */}
            <div className="rounded-3xl border border-border bg-surface p-8">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-subtle flex items-center justify-center text-4xl flex-shrink-0">
                  {tool.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-1">
                    <h1 className="font-display font-extrabold text-white text-3xl tracking-tight">
                      {tool.name}
                    </h1>
                    {tool.isNew && (
                      <span className="badge bg-accent/20 text-accent border border-accent/30">NEW</span>
                    )}
                    {tool.isTrending && (
                      <span className="badge bg-orange-400/10 text-orange-400 border border-orange-400/20">
                        🔥 TRENDING
                      </span>
                    )}
                  </div>
                  <p className="text-text-dim text-lg mb-3">{tool.tagline}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`badge border ${colors.bg} ${colors.text} ${colors.border}`}>
                      {tool.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-amber-400">★★★★★</span>
                      <span className="text-white font-mono font-bold">{tool.rating}</span>
                      <span className="text-muted">/5</span>
                    </div>
                    <span className="text-sm text-text-dim">{tool.pricing}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <section>
              <h2 className="font-display font-bold text-white text-xl mb-4">About {tool.name}</h2>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-text-dim leading-relaxed text-base">{tool.longDescription}</p>
              </div>
            </section>

            {/* Use Cases */}
            <section>
              <h2 className="font-display font-bold text-white text-xl mb-4">Best Use Cases</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tool.useCases.map((uc, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
                  >
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-accent text-xs">✓</span>
                    </div>
                    <span className="text-text-dim text-sm">{uc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Pros and Cons */}
            <section>
              <h2 className="font-display font-bold text-white text-xl mb-4">Pros & Cons</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                  <div className="font-display font-bold text-emerald-400 text-sm mb-3 flex items-center gap-2">
                    <span>✅</span> Pros
                  </div>
                  <ul className="space-y-2">
                    {tool.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-dim">
                        <span className="text-emerald-400 mt-0.5">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
                  <div className="font-display font-bold text-rose-400 text-sm mb-3 flex items-center gap-2">
                    <span>⚠️</span> Cons
                  </div>
                  <ul className="space-y-2">
                    {tool.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-dim">
                        <span className="text-rose-400 mt-0.5">−</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Tags */}
            <section>
              <h2 className="font-display font-bold text-white text-xl mb-4">Related Topics</h2>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="text-xs font-mono text-text-dim bg-subtle border border-border rounded-lg px-3 py-1.5 
                               hover:text-white hover:border-accent/30 transition-all"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">

            {/* CTA Card */}
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="rounded-2xl border border-accent/25 bg-accent/5 p-6">
                <div className="text-center mb-5">
                  <div className="text-4xl mb-3">{tool.emoji}</div>
                  <div className="font-display font-bold text-white text-xl">{tool.name}</div>
                  <div className="text-text-dim text-sm mt-1">{tool.pricing}</div>
                </div>

                {/* Rating bar */}
                <div className="mb-5">
                  <div className="flex justify-between text-xs text-muted mb-1.5">
                    <span>Overall Rating</span>
                    <span className="text-white font-mono">{tool.rating}/5</span>
                  </div>
                  <div className="score-bar h-2">
                    <div className="score-fill" style={{ width: `${(tool.rating / 5) * 100}%` }} />
                  </div>
                </div>

                <a
                  href={tool.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="glow-accent block w-full bg-accent hover:bg-accent-dim text-bg font-display font-bold 
                             text-base rounded-xl py-3.5 text-center transition-all hover:scale-[1.02] active:scale-[0.99] mb-3"
                >
                  Try {tool.name} Free →
                </a>

                <a
                  href={tool.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full border border-border hover:border-accent/30 text-text-dim hover:text-white 
                             text-sm font-body rounded-xl py-2.5 text-center transition-all"
                >
                  Visit Website ↗
                </a>

                <p className="text-xs text-muted/60 text-center mt-3">
                  Affiliate link · We may earn a commission
                </p>
              </div>

              {/* Quick facts */}
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="font-display font-semibold text-white text-sm mb-3">Quick Facts</div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Category</span>
                    <span className={`capitalize font-medium ${colors.text}`}>{tool.category}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Pricing</span>
                    <span className="text-white">{tool.pricing.split('/')[0].trim()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Rating</span>
                    <span className="text-white font-mono">{tool.rating} / 5</span>
                  </div>
                  {tool.isTrending && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Status</span>
                      <span className="text-orange-400">🔥 Trending</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div>
                <div className="font-display font-semibold text-white text-sm mb-3">
                  Similar {tool.category} Tools
                </div>
                <div className="space-y-2">
                  {relatedTools.map((t) => (
                    <ToolCard key={t.slug} tool={t} variant="compact" />
                  ))}
                </div>
                <Link
                  href={`/search?q=${tool.category}`}
                  className="block text-center text-sm text-accent hover:underline mt-3"
                >
                  See all {tool.category} tools →
                </Link>
              </div>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
