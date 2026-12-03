import Link from 'next/link'

export default function MovieNotFound() {
  return (
    <div className="empty-state">
      <div className="empty-icon">🎬</div>
      <h2>Movie not found</h2>
      <p>We could not find details for that movie title.</p>
      <Link href="/">Back to Discover</Link>
    </div>
  )
}
