import { Metadata } from 'next'
import { searchTools, getDetectedCategory } from '@/lib/search'
import { categories } from '@/data/tools'
import ToolCard from '@/components/ToolCard'
import SearchBar from '@/components/SearchBar'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

interface SearchPageProps {
  searchParams: { q?: string }
}

export function generateMetadata({ searchParams }: SearchPageProps): Metadata {
  const q = searchParams.q || ''
  return {
    title: q ? `"${q}" — AI Tools | ToolFlow` : 'Browse AI Tools | ToolFlow',
    description: q
      ? `Best AI tools for "${q}". Find and compare the top tools to help you ${q.toLowerCase()}.`
      : 'Browse all AI tools by category. Find the best tools for writing, video, design, coding, and more.',
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || ''
  const results = searchTools(query)
  const detectedCategory = query ? getDetectedCategory(query) : null
  const detectedCategoryInfo = detectedCategory
    ? categories.find((c) => c.id === detectedCategory)
    : null

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-muted font-mono mb-5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-text-dim">{query ? `"${query}"` : 'All Tools'}</span>
          </div>

          <SearchBar initialQuery={query} autoFocus={false} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <div className="font-display font-semibold text-white text-sm mb-3">Categories</div>
              <div className="space-y-1">
                <Link
                  href="/search?q="
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors
                    ${!query ? 'bg-subtle text-white' : 'text-muted hover:text-white hover:bg-subtle/60'}`}
                >
                  <span>🌐</span>
                  <span>All Tools</span>
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/search?q=${cat.id}`}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors
                      ${detectedCategory === cat.id ? 'bg-accent/10 text-accent border border-accent/20' : 'text-muted hover:text-white hover:bg-subtle/60'}`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Results */}
          <main className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                {query ? (
                  <div>
                    <h1 className="font-display font-bold text-white text-2xl">
                      {detectedCategoryInfo ? (
                        <>
                          <span className="mr-2">{detectedCategoryInfo.emoji}</span>
                          Best {detectedCategoryInfo.label} Tools
                        </>
                      ) : (
                        <>Results for &ldquo;{query}&rdquo;</>
                      )}
                    </h1>
                    {detectedCategoryInfo && (
                      <p className="text-sm text-text-dim mt-1">
                        Showing top {results.length} tools for{' '}
                        <span className="text-accent">&ldquo;{query}&rdquo;</span>
                      </p>
                    )}
                  </div>
                ) : (
                  <h1 className="font-display font-bold text-white text-2xl">All AI Tools</h1>
                )}
              </div>
              <span className="text-sm text-muted font-mono">{results.length} tools</span>
            </div>

            {/* Intent banner */}
            {query && detectedCategoryInfo && (
              <div className="mb-6 rounded-xl border border-accent/20 bg-accent/5 p-4 flex items-center gap-3">
                <span className="text-xl">{detectedCategoryInfo.emoji}</span>
                <div>
                  <div className="font-display font-semibold text-white text-sm">
                    Intent detected: {detectedCategoryInfo.label}
                  </div>
                  <div className="text-xs text-text-dim mt-0.5">
                    {detectedCategoryInfo.description} — showing the best tools for this goal
                  </div>
                </div>
              </div>
            )}

            {/* No results fallback */}
            {results.length === 0 && (
              <div className="text-center py-16">
                <div className="text-4xl mb-4">🤔</div>
                <h2 className="font-display font-bold text-white text-xl mb-2">No tools found</h2>
                <p className="text-text-dim mb-6">Try rephrasing your goal, e.g. &ldquo;create videos&rdquo; or &ldquo;write blog posts&rdquo;</p>
                <Link href="/" className="inline-flex items-center gap-2 text-accent hover:underline text-sm">
                  ← Back to home
                </Link>
              </div>
            )}

            {/* Tool grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map(({ tool, score, matchReasons }, i) => (
                <div
                  key={tool.slug}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <ToolCard
                    tool={tool}
                    rank={i + 1}
                    score={query ? score : undefined}
                    matchReasons={query ? matchReasons : undefined}
                    variant="search"
                  />
                </div>
              ))}
            </div>

            {/* Explore other categories */}
            {results.length > 0 && (
              <div className="mt-12">
                <h2 className="font-display font-semibold text-white text-lg mb-4">Explore Other Goals</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {categories
                    .filter((c) => c.id !== detectedCategory)
                    .slice(0, 4)
                    .map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/search?q=${cat.id}`}
                        className="flex items-center gap-2 p-3 rounded-xl border border-border bg-surface 
                                   hover:border-accent/30 hover:bg-subtle/50 transition-all text-sm text-text-dim hover:text-white"
                      >
                        <span>{cat.emoji}</span>
                        <span className="truncate">{cat.label}</span>
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
