import HomeExplorer from '@/components/HomeExplorer'
import { getPopularMovies, isDemoMode } from '@/lib/tmdb'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Discover Movies',
  description:
    'Explore popular movies, search films with live results, and save your favorites on Cine-Stream.',
}

export default async function HomePage() {
  let initialMovies = []
  let initialTotalPages = 1
  let initialError = ''

  try {
    const data = await getPopularMovies(1)
    initialMovies = data.results || []
    initialTotalPages = Math.min(data.total_pages || 1, 500)
  } catch (err) {
    initialError = err.message || 'Unable to load movies.'
  }

  return (
    <HomeExplorer
      initialMovies={initialMovies}
      initialTotalPages={initialTotalPages}
      initialError={initialError}
      demoMode={isDemoMode()}
    />
  )
}
