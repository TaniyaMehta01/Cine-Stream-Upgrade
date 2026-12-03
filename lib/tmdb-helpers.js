export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
export const BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280'

export function posterUrl(path) {
  return path ? `${IMAGE_BASE}${path}` : ''
}

export function backdropUrl(path) {
  return path ? `${BACKDROP_BASE}${path}` : ''
}
