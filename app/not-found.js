import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="empty-state">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link href="/">Go to Discover</Link>
    </div>
  )
}
