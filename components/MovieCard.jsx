import Link from 'next/link'
import { Star } from 'lucide-react'
import { posterUrl } from '@/lib/tmdb-helpers'
import FavoriteButton from './FavoriteButton'

export default function MovieCard({ movie }) {
  const poster = posterUrl(movie.poster_path)
  const year = movie.release_date?.slice(0, 4) || 'N/A'

  return (
    <article className="movie-card">
      <Link href={`/movie/${movie.id}`} className="poster-link" aria-label={`View ${movie.title}`}>
        <div className="poster-wrap">
          {poster ? (
            <img src={poster} alt={`${movie.title} poster`} loading="lazy" />
          ) : (
            <div className="poster-placeholder">
              <span>🎬</span>
              <strong>{movie.title}</strong>
              <small>CINE STREAM</small>
            </div>
          )}
          <div className="poster-overlay">
            <span>View details</span>
          </div>
        </div>
        <div className="movie-info">
          <h3 title={movie.title}>{movie.title}</h3>
          <div className="movie-meta">
            <span>{year}</span>
            <span className="rating">
              <Star size={14} fill="currentColor" /> {Number(movie.vote_average || 0).toFixed(1)}
            </span>
          </div>
        </div>
      </Link>
      <FavoriteButton movie={movie} />
    </article>
  )
}
