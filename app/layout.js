import { DM_Sans, Space_Grotesk } from 'next/font/google'
import Navbar from '@/components/Navbar'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata = {
  title: {
    default: 'Cine-Stream | Discover Movies',
    template: '%s | Cine-Stream',
  },
  description:
    'Explore popular movies, search titles, match films to your mood, and keep your favorites close on Cine-Stream.',
}

export const viewport = {
  themeColor: '#090d18',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">{children}</main>
          <footer className="footer">
            <p>© {new Date().getFullYear()} Cine-Stream · Discover your next favorite film.</p>
            <p>
              Movie data provided by TMDB. This product uses the TMDB API but is not endorsed or
              certified by TMDB.
            </p>
          </footer>
        </div>
      </body>
    </html>
  )
}
