import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Star } from 'lucide-react'
import { getMovieDetails } from '@/lib/tmdb'
import { backdropUrl, posterUrl } from '@/lib/tmdb-helpers'
import FavoriteButton from '@/components/FavoriteButton'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { id } = await params

  try {
    const movie = await getMovieDetails(id)
    if (!movie) {
      return {
        title: 'Movie Not Found',
        description: 'The requested movie could not be found on Cine-Stream.',
      }
    }

    const year = movie.release_date?.slice(0, 4)
    const title = year ? `${movie.title} (${year})` : movie.title
    const description =
      movie.overview?.trim() ||
      `Explore ratings, release details, and overview for ${movie.title} on Cine-Stream.`
    const image = backdropUrl(movie.backdrop_path) || posterUrl(movie.poster_path)

    return {
      title,
      description,
      openGraph: {
        title: `${title} | Cine-Stream`,
        description,
        ...(image ? { images: [{ url: image, alt: `${movie.title} poster` }] } : {}),
      },
    }
  } catch {
    return {
      title: 'Movie Details',
      description: 'Discover movie ratings, release dates, and details on Cine-Stream.',
    }
  }
}

export default async function MovieDetailsPage({ params }) {
  const { id } = await params

  let movie = null
  let error = ''

  try {
    movie = await getMovieDetails(id)
  } catch (err) {
    error = err.message || 'Unable to load movie details.'
  }

  if (error) {
    return (
      <article className="details-page">
        <Link href="/" className="back-link">
          <ArrowLeft size={17} /> Back to Discover
        </Link>
        <div className="error-box">{error}</div>
      </article>
    )
  }

  if (!movie) {
    notFound()
  }

  const backdrop = backdropUrl(movie.backdrop_path)
  const poster = posterUrl(movie.poster_path)

  return (
    <article className="details-page">
      <Link href="/" className="back-link">
        <ArrowLeft size={17} /> Back to Discover
      </Link>
      <div
        className="details-hero"
        style={
          backdrop
            ? {
                backgroundImage: `linear-gradient(90deg, #090d18 10%, rgba(9,13,24,.82) 55%, rgba(9,13,24,.35)), url(${backdrop})`,
              }
            : undefined
        }
      >
        <div className="details-poster">
          {poster ? (
            <img src={poster} alt={`${movie.title} poster`} />
          ) : (
            <div className="poster-placeholder">
              <span>🎬</span>
              <strong>{movie.title}</strong>
            </div>
          )}
        </div>
        <div className="details-copy">
          <span className="eyebrow">MOVIE DETAILS</span>
          <h1>{movie.title}</h1>
          <div className="details-meta">
            <span>{movie.release_date?.slice(0, 4) || 'Release date N/A'}</span>
            <span>
              <Star size={15} fill="currentColor" /> {Number(movie.vote_average || 0).toFixed(1)} /
              10
            </span>
            {movie.runtime ? <span>{movie.runtime} min</span> : null}
          </div>
          <p>{movie.overview || 'No description is available for this title.'}</p>
          <FavoriteButton movie={movie} variant="pill" />
        </div>
      </div>
    </article>
  )
}
