'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { getFavorites, removeFavorite } from '@/lib/favorites'
import MovieGrid from './MovieGrid'

export default function FavoritesClient() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const update = () => setMovies(getFavorites())
    update()
    window.addEventListener('favorites-updated', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('favorites-updated', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  return (
    <>
      <section className="page-heading">
        <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
        <h1>
          <Heart className="heading-icon" /> My Favorites
        </h1>
        <p>Movies you saved for another movie night.</p>
      </section>
      <MovieGrid movies={movies} />
      {movies.length > 0 && (
        <button
          type="button"
          className="text-button clear-button"
          onClick={() => {
            movies.forEach((movie) => removeFavorite(movie.id))
            setMovies([])
          }}
        >
          Clear favorites
        </button>
      )}
    </>
  )
}
