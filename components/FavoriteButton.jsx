'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { isFavorite, toggleFavorite } from '@/lib/favorites'

export default function FavoriteButton({ movie, variant = 'icon' }) {
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    const sync = () => setFavorite(isFavorite(movie.id))
    sync()
    window.addEventListener('favorites-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('favorites-updated', sync)
      window.removeEventListener('storage', sync)
    }
  }, [movie.id])

  function handleClick(event) {
    event.preventDefault()
    event.stopPropagation()
    setFavorite(toggleFavorite(movie))
  }

  if (variant === 'pill') {
    return (
      <button
        type="button"
        className={`primary-button ${favorite ? 'saved' : ''}`}
        onClick={handleClick}
      >
        <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />{' '}
        {favorite ? 'Saved to Favorites' : 'Add to Favorites'}
      </button>
    )
  }

  return (
    <button
      type="button"
      className={`favorite-button ${favorite ? 'active' : ''}`}
      onClick={handleClick}
      aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
    </button>
  )
}
