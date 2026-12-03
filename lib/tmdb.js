import { cache } from 'react'

const BASE_URL = 'https://api.themoviedb.org/3'

function getApiKey() {
  return (
    process.env.TMDB_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_TMDB_API_KEY?.trim() ||
    process.env.VITE_TMDB_API_KEY?.trim() ||
    ''
  )
}

export function isDemoMode() {
  const key = getApiKey()
  return !key || key === 'your_tmdb_api_key_here'
}

const demoMovies = [
  { id: 1, title: 'The Grand Adventure', overview: 'A group of friends sets out on an unforgettable journey across mysterious landscapes.', poster_path: null, backdrop_path: null, release_date: '2024-05-17', vote_average: 8.2, genre_ids: [12, 18] },
  { id: 2, title: 'Midnight Signal', overview: 'A late-night radio host receives a message that changes everything.', poster_path: null, backdrop_path: null, release_date: '2023-10-06', vote_average: 7.8, genre_ids: [53, 9648] },
  { id: 3, title: 'Beyond the Horizon', overview: 'An ambitious crew explores a distant world and discovers a new beginning.', poster_path: null, backdrop_path: null, release_date: '2025-02-14', vote_average: 8.5, genre_ids: [878, 12] },
  { id: 4, title: 'The Last Laugh', overview: 'An aspiring comedian finds friendship and confidence in an unexpected place.', poster_path: null, backdrop_path: null, release_date: '2022-08-19', vote_average: 7.1, genre_ids: [35, 18] },
  { id: 5, title: 'Hidden Kingdom', overview: 'A young explorer uncovers the secrets of an ancient kingdom.', poster_path: null, backdrop_path: null, release_date: '2024-11-01', vote_average: 7.9, genre_ids: [14, 12] },
  { id: 6, title: 'City of Echoes', overview: 'A detective follows a trail of clues through a city full of secrets.', poster_path: null, backdrop_path: null, release_date: '2023-04-21', vote_average: 7.6, genre_ids: [80, 9648] },
  { id: 7, title: 'Summer Notes', overview: 'A heartwarming story about music, family, and new beginnings.', poster_path: null, backdrop_path: null, release_date: '2021-06-11', vote_average: 7.4, genre_ids: [10749, 18] },
  { id: 8, title: 'Orbit One', overview: 'A space mission faces its greatest challenge far from Earth.', poster_path: null, backdrop_path: null, release_date: '2025-01-10', vote_average: 8.0, genre_ids: [878, 53] },
]

async function request(path, params = {}, { allowNotFound = false } = {}) {
  const apiKey = getApiKey()
  if (!apiKey || apiKey === 'your_tmdb_api_key_here') return null

  const url = new URL(`${BASE_URL}${path}`)
  url.search = new URLSearchParams({ api_key: apiKey, language: 'en-US', ...params }).toString()

  const response = await fetch(url.toString(), { cache: 'no-store' })
  if (allowNotFound && response.status === 404) {
    return { notFound: true }
  }
  if (!response.ok) {
    const message =
      response.status === 401
        ? 'TMDB API key is invalid. Check your .env.local file.'
        : `TMDB request failed (${response.status}).`
    throw new Error(message)
  }
  return response.json()
}

export async function getPopularMovies(page = 1) {
  const safePage = Number(page) > 0 ? Number(page) : 1
  const data = await request('/movie/popular', { page: String(safePage) })
  if (data) return data
  return {
    page: safePage,
    results:
      safePage === 1
        ? demoMovies
        : demoMovies.map((movie) => ({ ...movie, id: movie.id + safePage * 100 })),
    total_pages: 5,
  }
}

export async function searchMovies(query, page = 1) {
  const safePage = Number(page) > 0 ? Number(page) : 1
  const cleanQuery = String(query || '').trim()
  if (!cleanQuery) return getPopularMovies(safePage)

  const data = await request('/search/movie', {
    query: cleanQuery,
    page: String(safePage),
    include_adult: 'false',
  })
  if (data) return data

  const results = demoMovies.filter((movie) =>
    movie.title.toLowerCase().includes(cleanQuery.toLowerCase()),
  )
  return { page: safePage, results, total_pages: 1 }
}

export const getMovieDetails = cache(async function getMovieDetails(id) {
  const data = await request(`/movie/${encodeURIComponent(id)}`, {}, { allowNotFound: true })
  if (data?.notFound) return null
  if (data) return data

  const exact = demoMovies.find((movie) => String(movie.id) === String(id))
  if (exact) return exact

  const numericId = Number(id)
  if (Number.isInteger(numericId) && numericId > 100) {
    const baseMatch = demoMovies.find((movie) => movie.id === numericId % 100)
    if (baseMatch) return { ...baseMatch, id: numericId }
  }
  return demoMovies[0]
})
