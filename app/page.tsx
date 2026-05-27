import { Metadata } from 'next'
import SearchBar from '@/components/SearchBar'
import ToolCard from '@/components/ToolCard'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getTrendingTools, categories } from '@/data/tools'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'ToolFlow — Find the Best AI Tools for Any Task',
  description: 'Type what you want to do, and ToolFlow instantly recommends the best AI tools for you. The intelligent AI tool recommendation engine.',
}

export default function HomePage() {
  const trendingTools = getTrendingTools()

  return (
    <div className="min-h-screen bg-bg grid-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Radial glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(232,248,64,0.3) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
            <span className="text-xs font-mono text-accent tracking-wider uppercase">AI Tool Recommendation Engine</span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl text-white leading-[1.05] tracking-tight mb-6 animate-fade-up delay-100">
            Find the Best{' '}
            <span className="text-glow" style={{ color: '#e8f840' }}>AI Tools</span>
            <br />
            for Any Task
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-text-dim max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
            Stop searching. Type what you want to accomplish, and we instantly recommend
            the best AI tools — ranked and ready.
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto animate-fade-up delay-300">
            <SearchBar size="large" />
          </div>

          {/* Stats */}
          <div className="mt-10 flex items-center justify-center gap-8 animate-fade-up delay-400">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display font-bold text-white text-xl">{s.value}</div>
                <div className="text-xs text-muted mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-white text-xl">Browse by Category</h2>
          <span className="text-xs text-muted font-mono">8 categories</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/search?q=${encodeURIComponent(cat.id)}`}
              className="group flex flex-col items-center gap-2 p-4 rounded-2xl border border-border 
                         bg-surface hover:border-accent/30 hover:bg-subtle/50 transition-all animate-fade-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className="text-xs font-body text-text-dim group-hover:text-white transition-colors text-center">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h2 className="font-display font-bold text-white text-xl">Trending Now</h2>
            <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/20 rounded-full px-2.5 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
              <span className="text-xs font-mono text-accent">Live</span>
            </div>
          </div>
          <Link href="/search?q=" className="text-sm text-muted hover:text-white transition-colors font-body">
            See all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {trendingTools.map((tool, i) => (
            <div
              key={tool.slug}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <ToolCard tool={tool} variant="trending" />
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-white text-3xl mb-3">How ToolFlow Works</h2>
            <p className="text-text-dim">From intent to the perfect AI tool in seconds</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-mono font-bold text-accent text-sm">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base mb-1">{step.title}</h3>
                  <p className="text-sm text-text-dim leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

const STATS = [
  { value: '35+', label: 'AI Tools' },
  { value: '8', label: 'Categories' },
  { value: '100%', label: 'Free to use' },
]

const HOW_IT_WORKS = [
  {
    title: 'Describe your goal',
    desc: 'Type what you want to do in plain English — "create YouTube videos", "write SEO articles", anything.',
  },
  {
    title: 'We analyze your intent',
    desc: 'Our recommendation engine maps your goal to the right category and scores every tool by relevance.',
  },
  {
    title: 'Pick your tool, go build',
    desc: 'Get ranked recommendations with pros, cons, and pricing. One click takes you straight to the tool.',
  },
]
