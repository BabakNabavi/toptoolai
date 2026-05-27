'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

interface SearchBarProps {
  initialQuery?: string
  size?: 'default' | 'large'
  autoFocus?: boolean
}

export default function SearchBar({ initialQuery = '', size = 'default', autoFocus = false }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  const handleSuggestion = (suggestion: string) => {
    setQuery(suggestion)
    router.push(`/search?q=${encodeURIComponent(suggestion)}`)
  }

  const isLarge = size === 'large'

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative w-full">
        {/* Search Icon */}
        <div className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none ${isLarge ? 'left-5' : 'left-4'}`}>
          <SearchIcon size={isLarge ? 20 : 18} />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isLarge ? 'e.g. create videos, write blog posts, design logos...' : 'Search AI tools...'}
          autoFocus={autoFocus}
          className={`
            search-input w-full bg-surface border border-border rounded-xl text-white
            placeholder-muted font-body transition-all outline-none
            ${isLarge
              ? 'pl-14 pr-36 py-5 text-base md:text-lg'
              : 'pl-11 pr-28 py-3.5 text-sm'
            }
          `}
        />

        <button
          type="submit"
          className={`
            absolute right-2 top-1/2 -translate-y-1/2 bg-accent hover:bg-accent-dim
            text-bg font-display font-bold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]
            ${isLarge ? 'px-5 py-2.5 text-sm' : 'px-4 py-2 text-xs'}
          `}
        >
          Find Tools →
        </button>
      </form>

      {/* Quick suggestions shown only in large mode */}
      {isLarge && (
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {SUGGESTIONS.map((s) => (
            <button
              key={s.label}
              onClick={() => handleSuggestion(s.query)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border 
                         bg-surface/50 text-sm text-text-dim hover:text-white hover:border-accent/30 
                         hover:bg-subtle transition-all font-body"
            >
              <span>{s.emoji}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const SUGGESTIONS = [
  { emoji: '🎬', label: 'Create videos', query: 'create videos' },
  { emoji: '✍️', label: 'Write content', query: 'write blog posts' },
  { emoji: '🎨', label: 'Design images', query: 'design images' },
  { emoji: '💻', label: 'Code faster', query: 'coding tools' },
  { emoji: '⚡', label: 'Automate work', query: 'automate workflows' },
  { emoji: '🎵', label: 'Make music', query: 'create music' },
  { emoji: '🔍', label: 'Research', query: 'research tools' },
]

function SearchIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}
