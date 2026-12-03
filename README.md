<<<<<<< HEAD
# CINE-STREAM – Next.js 15 Movie Explorer

A responsive Next.js 15 (App Router) movie discovery application upgraded from the Vite + React SPA to Server-Side Rendering (SSR), Server/Client Component isolation, and dynamic SEO metadata injection using the TMDB REST API.

## Upgraded Architecture (Next.js 15 App Router)
- **App Router File-Based Routing** (replaced `react-router-dom`):
  - `/` (`app/page.js`) – Server-rendered Discover page fetching initial TMDB Popular Movies on the server
  - `/favorites` (`app/favorites/page.js`) – Saved favorites collection (`localStorage`)
  - `/mood` (`app/mood/page.js`) – Mood Matcher with keyword fallback and optional AI endpoint
  - `/movie` (`app/movie/page.js`) – Redirects to `/`
  - `/movie/[id]` (`app/movie/[id]/page.js`) – Dynamic SSR movie details page with `generateMetadata`
  - `/api/movies/popular` & `/api/movies/search` – Route Handlers proxying TMDB requests so `TMDB_API_KEY` stays server-side
- **Server / Client Component Isolation**:
  - Server Components (`app/layout.js`, `app/page.js`, `app/movie/[id]/page.js`, `components/MovieCard.jsx`, `components/MovieGrid.jsx`, `components/Loader.jsx`) render initial markup and perform initial TMDB fetches without `useEffect`.
  - Client Components (`components/Navbar.jsx`, `components/HomeExplorer.jsx`, `components/FavoriteButton.jsx`, `components/FavoritesClient.jsx`, `components/MoodMatcherClient.jsx`) use `"use client"` strictly for interactive browser events, state, debounced search, infinite scroll, and `localStorage`.
- **Dynamic SSR & SEO**:
  - `/movie/[id]` fetches movie details on the server (`React.cache` deduplicated) and uses Next.js `generateMetadata` to inject dynamic `<title>`, `<meta name="description">`, and Open Graph tags per movie payload.

## Requirements
- Node.js (LTS 18.18+ or 20+ recommended) and npm
- Free TMDB API key: https://developer.themoviedb.org/

## Setup & Run
1. Open the `Cine-Stream-Upgraded` folder in your editor/terminal.
2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env.local` and add your TMDB key:

```env
TMDB_API_KEY=your_actual_tmdb_api_key
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

For a production build and start:

```bash
npm run build
npm run start
```

## Main Folders
```text
Cine-Stream-Upgraded/
├── app/
│   ├── api/movies/
│   │   ├── popular/route.js
│   │   └── search/route.js
│   ├── favorites/page.js
│   ├── mood/page.js
│   ├── movie/
│   │   ├── page.js
│   │   └── [id]/
│   │       ├── not-found.js
│   │       └── page.js
│   ├── globals.css
│   ├── layout.js
│   ├── not-found.js
│   └── page.js
├── components/
│   ├── FavoriteButton.jsx
│   ├── FavoritesClient.jsx
│   ├── HomeExplorer.jsx
│   ├── Loader.jsx
│   ├── MoodMatcherClient.jsx
│   ├── MovieCard.jsx
│   ├── MovieGrid.jsx
│   └── Navbar.jsx
├── lib/
│   ├── debounce.js
│   ├── favorites.js
│   ├── tmdb-helpers.js
│   └── tmdb.js
├── public/
│   └── .gitkeep
├── .env.example
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
└── README.md
```

## Notes
- Without `TMDB_API_KEY` configured, the app runs in demo mode with sample movie data across SSR, search, pagination, and `/movie/[id]`.
- Movie data is provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
=======
# Cine-Stream-Upgrade
>>>>>>> 152c57a2f4e052d05f8c21b0d827b5f6dd43a4f4
