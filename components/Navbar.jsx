'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Clapperboard, Heart, House, Sparkles } from 'lucide-react'
import { getFavorites } from '@/lib/favorites'

export default function Navbar() {
  const pathname = usePathname()
  const [favoriteCount, setFavoriteCount] = useState(0)

  useEffect(() => {
    const update = () => setFavoriteCount(getFavorites().length)
    update()
    window.addEventListener('favorites-updated', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('favorites-updated', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  return (
    <header className="topbar">
      <Link href="/" className="brand">
        <span className="brand-icon">
          <Clapperboard size={22} />
        </span>
        <span>
          CINE<span className="brand-accent">STREAM</span>
        </span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link href="/" className={pathname === '/' ? 'active' : ''}>
          <House size={17} /> <span>Discover</span>
        </Link>
        <Link href="/favorites" className={pathname?.startsWith('/favorites') ? 'active' : ''}>
          <Heart size={17} /> <span>Favorites</span>
          <span className="count">{favoriteCount}</span>
        </Link>
        <Link href="/mood" className={pathname?.startsWith('/mood') ? 'active' : ''}>
          <Sparkles size={17} /> <span>Mood Matcher</span>
        </Link>
      </nav>
    </header>
  )
}
