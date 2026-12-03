'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useDebouncedValue } from '@/lib/debounce'
import MovieGrid from './MovieGrid'
import Loader from './Loader'

async function fetchMoviePage({ query, page }) {
  const endpoint = query
    ? `/api/movies/search?query=${encodeURIComponent(query)}&page=${page}`
    : `/api/movies/popular?page=${page}`

  const response = await fetch(endpoint)
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.error || 'Unable to load movies.')
  }
  return data
}

export default function HomeExplorer({
  initialMovies,
  initialTotalPages,
  initialError = '',
  demoMode = false,
}) {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 500)
  const [movies, setMovies] = useState(initialMovies)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(initialTotalPages)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(initialError)
  const sentinel = useRef(null)
  const requestId = useRef(0)
  const didMount = useRef(false)

  const loadFirstPage = useCallback(async (searchTerm) => {
    const id = ++requestId.current
    setLoading(true)
    setError('')
    setPage(1)
    try {
      const data = await fetchMoviePage({ query: searchTerm, page: 1 })
      if (id !== requestId.current) return
      setMovies(data.results || [])
      setTotalPages(Math.min(data.total_pages || 1, 500))
    } catch (err) {
      if (id === requestId.current) setError(err.message || 'Unable to load movies.')
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true
      return
    }

    const trimmed = debouncedQuery.trim()
    if (!trimmed && !initialError) {
      ++requestId.current
      setMovies(initialMovies)
      setPage(1)
      setTotalPages(initialTotalPages)
      setError('')
      setLoading(false)
      return
    }

    loadFirstPage(trimmed)
  }, [debouncedQuery, initialError, initialMovies, initialTotalPages, loadFirstPage])

  const loadMore = useCallback(async () => {
    if (loading || loadingMore || page >= totalPages) return
    setLoadingMore(true)
    const nextPage = page + 1
    try {
      const data = await fetchMoviePage({ query: debouncedQuery.trim(), page: nextPage })
      setMovies((current) => {
        const known = new Set(current.map((movie) => movie.id))
        return [...current, ...(data.results || []).filter((movie) => !known.has(movie.id))]
      })
      setPage(nextPage)
    } catch (err) {
      setError(err.message || 'Could not load more movies.')
    } finally {
      setLoadingMore(false)
    }
  }, [loading, loadingMore, page, totalPages, debouncedQuery])

  useEffect(() => {
    const node = sentinel.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore()
      },
      { rootMargin: '300px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [loadMore])

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">YOUR NEXT MOVIE NIGHT STARTS HERE</span>
          <h1>
            Stories worth
            <br />
            <span className="gradient-text">staying in for.</span>
          </h1>
          <p>Explore popular movies, find hidden gems, and keep your favorites close.</p>
          <div className="search-box">
            <Search size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search movies..."
              aria-label="Search movies"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={18} />
              </button>
            )}
            <span className="search-shortcut">500ms</span>
          </div>
          <small className="search-hint">
            Search waits until you stop typing before requesting results.
          </small>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="clapper">▶</div>
          <span className="floating-star">✦</span>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <span className="eyebrow">{query ? 'FIND YOUR FILM' : 'HANDPICKED FOR YOU'}</span>
          <h2>{query ? `Results for “${query}”` : 'Popular right now'}</h2>
        </div>
        <span className="result-label">{movies.length} titles loaded</span>
      </section>

      {demoMode && (
        <div className="notice">
          <strong>Demo mode:</strong> Add your TMDB API key to the <code>.env.local</code> file
          to load live movie data. Sample movies are shown for now.
        </div>
      )}
      {error && (
        <div className="error-box">
          {error}{' '}
          <button type="button" onClick={() => loadFirstPage(debouncedQuery.trim())}>
            Try again
          </button>
        </div>
      )}
      {loading ? <Loader /> : <MovieGrid movies={movies} />}
      {loadingMore && <Loader text="Finding more movies..." />}
      {!loading && page < totalPages && <div ref={sentinel} className="scroll-sentinel" aria-hidden="true" />}
      {!loading && page >= totalPages && movies.length > 0 && (
        <p className="end-message">You’re all caught up. Happy watching!</p>
      )}
    </>
  )
}
