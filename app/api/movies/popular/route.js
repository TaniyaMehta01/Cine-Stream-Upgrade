import { NextResponse } from 'next/server'
import { getPopularMovies } from '@/lib/tmdb'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const page = Number(searchParams.get('page') || 1)

  try {
    const data = await getPopularMovies(page)
    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Unable to load popular movies.' },
      { status: 500 },
    )
  }
}
