import Link from 'next/link'
import { Tool } from '@/data/tools'

const categoryColors: Record<string, string> = {
  video: 'text-rose-400 bg-rose-400/10 border-rose-400/20',
  writing: 'text-sky-400 bg-sky-400/10 border-sky-400/20',
  design: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  coding: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  productivity: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  audio: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
  research: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  marketing: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
}

interface ToolCardProps {
  tool: Tool
  rank?: number
  score?: number
  matchReasons?: string[]
  variant?: 'search' | 'trending' | 'compact'
}

export default function ToolCard({ tool, rank, score, matchReasons, variant = 'trending' }: ToolCardProps) {
  const categoryColor = categoryColors[tool.category] || 'text-gray-400 bg-gray-400/10 border-gray-400/20'

  if (variant === 'compact') {
    return (
      <Link href={`/tool/${tool.slug}`} className="block group">
        <div className="tool-card flex items-center gap-3 p-3 rounded-xl border border-border bg-surface hover:bg-subtle/50">
          <div className="w-10 h-10 rounded-lg bg-subtle flex items-center justify-center text-xl flex-shrink-0">
            {tool.emoji}
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-display font-semibold text-white text-sm">{tool.name}</div>
            <div className="text-xs text-muted truncate">{tool.tagline}</div>
          </div>
          <span className={`badge border flex-shrink-0 ${categoryColor}`}>
            {tool.category}
          </span>
        </div>
      </Link>
    )
  }

  if (variant === 'search') {
    const normalizedScore = score ? Math.min(100, Math.round((score / 100) * 100)) : 50

    return (
      <div className="tool-card group rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              {rank && (
                <span className="font-mono text-xs text-muted w-5 text-right flex-shrink-0">
                  #{rank}
                </span>
              )}
              <div className="w-11 h-11 rounded-xl bg-subtle flex items-center justify-center text-2xl flex-shrink-0">
                {tool.emoji}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display font-bold text-white text-lg leading-tight">
                    {tool.name}
                  </h3>
                  {tool.isNew && (
                    <span className="badge bg-accent/20 text-accent border border-accent/30">NEW</span>
                  )}
                </div>
                <span className={`badge border mt-0.5 ${categoryColor}`}>
                  {tool.category}
                </span>
              </div>
            </div>

            {/* Match score */}
            {score !== undefined && (
              <div className="flex-shrink-0 text-right">
                <div className="font-mono text-xs text-muted mb-1">match</div>
                <div className="w-16">
                  <div className="score-bar">
                    <div className="score-fill" style={{ width: `${normalizedScore}%` }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-text-dim text-sm leading-relaxed mb-3 line-clamp-2">
            {tool.description}
          </p>

          {/* Match reasons */}
          {matchReasons && matchReasons.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {matchReasons.slice(0, 2).map((r) => (
                <span key={r} className="inline-flex items-center gap-1 text-xs text-accent/80 bg-accent/5 border border-accent/15 rounded-full px-2.5 py-0.5">
                  <span className="text-accent">✓</span> {r}
                </span>
              ))}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tool.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="text-xs text-muted bg-subtle rounded-md px-2 py-0.5 font-mono">
                {tag}
              </span>
            ))}
          </div>

          {/* Rating + Pricing */}
          <div className="flex items-center justify-between text-xs text-muted mb-4">
            <div className="flex items-center gap-1">
              <span className="text-amber-400">★</span>
              <span className="text-white font-mono">{tool.rating}</span>
              <span>/5</span>
            </div>
            <span className="text-text-dim">{tool.pricing}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <a
              href={tool.affiliateLink}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="flex-1 bg-accent hover:bg-accent-dim text-bg font-display font-bold text-sm 
                         rounded-xl py-2.5 text-center transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              Try Now →
            </a>
            <Link
              href={`/tool/${tool.slug}`}
              className="px-4 rounded-xl border border-border hover:border-accent/30 text-text-dim 
                         hover:text-white text-sm font-body transition-all py-2.5"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Default trending card
  return (
    <Link href={`/tool/${tool.slug}`} className="block group">
      <div className="tool-card h-full rounded-2xl border border-border bg-surface p-5 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-subtle flex items-center justify-center text-2xl flex-shrink-0">
            {tool.emoji}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-white text-base leading-tight truncate">
                {tool.name}
              </h3>
              {tool.isTrending && (
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" title="Trending" />
              )}
            </div>
            <span className={`badge border mt-0.5 ${categoryColor}`}>
              {tool.category}
            </span>
          </div>
        </div>

        <p className="text-text-dim text-sm leading-relaxed flex-1 line-clamp-2 mb-4">
          {tool.tagline}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs">
            <span className="text-amber-400">★</span>
            <span className="text-white font-mono">{tool.rating}</span>
          </div>
          <span className="text-xs text-muted font-body">{tool.pricing.split('/')[0].trim()}</span>
        </div>
      </div>
    </Link>
  )
}
