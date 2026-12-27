import { useMemo, useState } from 'react'
import {
  Bell,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Compass,
  Gamepad2,
  Heart,
  LayoutGrid,
  Library,
  Menu,
  Search,
  Settings,
  ShoppingBag,
  Star,
  Users,
  X,
} from 'lucide-react'

const games = [
  {
    id: 1,
    title: 'Elden Ring',
    genre: 'Action RPG',
    rating: '4.9',
    price: '$59.99',
    image: `${import.meta.env.BASE_URL}images/elden-ring.svg`,
  },
  {
    id: 2,
    title: 'Cyberpunk 2077',
    genre: 'Open World',
    rating: '4.7',
    price: '$39.99',
    image: `${import.meta.env.BASE_URL}images/cyberpunk.svg`,
  },
  {
    id: 3,
    title: 'Ghost of Tsushima',
    genre: 'Adventure',
    rating: '4.8',
    price: '$49.99',
    image: `${import.meta.env.BASE_URL}images/ghost.svg`,
  },
  {
    id: 4,
    title: 'Starfield',
    genre: 'Sci-Fi RPG',
    rating: '4.5',
    price: '$69.99',
    image: `${import.meta.env.BASE_URL}images/starfield.svg`,
  },
  {
    id: 5,
    title: 'Hades II',
    genre: 'Roguelike',
    rating: '4.9',
    price: '$29.99',
    image: `${import.meta.env.BASE_URL}images/hades.svg`,
  },
  {
    id: 6,
    title: 'Black Myth',
    genre: 'Action',
    rating: '4.6',
    price: '$59.99',
    image: `${import.meta.env.BASE_URL}images/black-myth.svg`,
  },
]

const navItems = [
  { label: 'Discover', icon: Compass },
  { label: 'Browse', icon: LayoutGrid },
  { label: 'Store', icon: ShoppingBag },
]

const libraryItems = [
  { label: 'My Library', icon: Library },
  { label: 'Favorites', icon: Heart },
  { label: 'Community', icon: Users },
]

function App() {
  const [activeNav, setActiveNav] = useState('Discover')
  const [activeGenre, setActiveGenre] = useState('All')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([1, 3])
  const [mobileMenu, setMobileMenu] = useState(false)

  const filteredGames = useMemo(() => {
    const query = search.trim().toLowerCase()
    return games.filter((game) => {
      const matchesSearch =
        !query ||
        game.title.toLowerCase().includes(query) ||
        game.genre.toLowerCase().includes(query)
      const matchesGenre = activeGenre === 'All' || game.genre.includes(activeGenre)
      const matchesFavorites = activeNav !== 'Favorites' || favorites.includes(game.id)
      return matchesSearch && matchesGenre && matchesFavorites
    })
  }, [search, activeGenre, activeNav, favorites])

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const selectNav = (label) => {
    setActiveNav(label)
    setMobileMenu(false)
  }

  return (
    <main className="min-h-screen bg-[#090a0c] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-white/[0.07] bg-[#0d0e11] px-4 py-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenu ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-8 flex h-10 items-center px-2">
            <button
              type="button"
              aria-label="Close menu"
              className="mr-2 rounded-md p-1 text-zinc-400 lg:hidden"
              onClick={() => setMobileMenu(false)}
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="grid size-8 place-items-center rounded-lg bg-[#ff5533] shadow-[0_8px_24px_rgba(255,85,51,.24)]">
                <Gamepad2 size={18} strokeWidth={2.4} />
              </div>
              <span className="text-[17px] font-semibold tracking-tight">Game Vault</span>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => selectNav(label)}
                className={`flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition ${
                  activeNav === label
                    ? 'bg-white/[0.08] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-7 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-600">
            Library
          </div>
          <nav className="mt-2 space-y-1">
            {libraryItems.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => selectNav(label)}
                className={`flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition ${
                  activeNav === label
                    ? 'bg-white/[0.08] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                <Icon size={18} strokeWidth={1.8} />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-1">
            <button
              type="button"
              className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
            >
              <Settings size={18} strokeWidth={1.8} />
              Settings
            </button>
            <button
              type="button"
              className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
            >
              <CircleHelp size={18} strokeWidth={1.8} />
              Help & support
            </button>
          </div>
        </aside>

        {mobileMenu && (
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setMobileMenu(false)}
          />
        )}

        <section className="min-w-0 flex-1 px-5 pb-12 sm:px-8 lg:px-10 xl:px-12">
          <header className="flex h-[88px] items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/[0.08] text-zinc-300 lg:hidden"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={19} />
            </button>

            <label className="relative flex h-11 max-w-[460px] flex-1 items-center">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 text-zinc-500"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search games"
                className="h-full w-full rounded-lg border border-white/[0.08] bg-[#111216] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#ff5533]/50 focus:ring-2 focus:ring-[#ff5533]/10"
              />
            </label>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Notifications"
                className="relative grid size-10 place-items-center rounded-lg text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
              >
                <Bell size={18} />
                <span className="absolute right-2.5 top-2 size-1.5 rounded-full bg-[#ff5533]" />
              </button>
              <button
                type="button"
                className="flex h-10 items-center gap-2 rounded-lg px-1.5 text-sm"
              >
                <div className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-[#f8b34b] to-[#b64b5f] text-xs font-bold">
                  AK
                </div>
                <ChevronDown size={15} className="hidden text-zinc-500 sm:block" />
              </button>
            </div>
          </header>

          <section className="relative mt-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#17191d] shadow-[0_24px_80px_rgba(0,0,0,.22)]">
            <img
              src={`${import.meta.env.BASE_URL}images/hero.svg`}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_45%,rgba(255,85,51,.18),transparent_45%),linear-gradient(90deg,#17191d_0%,rgba(23,25,29,.88)_48%,rgba(23,25,29,.08)_100%)]" />
            <div className="relative max-w-xl px-7 py-10 sm:px-10 sm:py-12 md:py-14">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-300 backdrop-blur">
                <Star size={12} fill="#ff5533" className="text-[#ff5533]" />
                Featured
              </div>
              <h1 className="max-w-md text-3xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
                New worlds are waiting
              </h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-zinc-300">
                Explore the latest releases and discover your next unforgettable adventure.
              </p>
              <button
                type="button"
                onClick={() => document.getElementById('game-catalog')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-7 h-11 rounded-lg bg-[#ff5533] px-5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(255,85,51,.22)] transition hover:-translate-y-0.5 hover:bg-[#ff694b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8b72]"
              >
                Explore now
              </button>
            </div>
          </section>

          <section id="game-catalog" className="mt-9 scroll-mt-6">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">Popular games</h2>
                <p className="mt-1 text-sm text-zinc-500">Top picks for you · {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'}</p>
              </div>
              <button
                type="button"
                className="flex items-center gap-1 text-sm text-zinc-400 transition hover:text-white"
              >
                View all <ChevronRight size={16} />
              </button>
            </div>

            <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
              {['All', 'Action', 'Adventure', 'RPG', 'Sci-Fi', 'Roguelike'].map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setActiveGenre(genre)}
                  className={`h-9 shrink-0 rounded-full px-4 text-sm transition ${
                    activeGenre === genre
                      ? 'bg-white text-black'
                      : 'border border-white/[0.07] bg-[#111216] text-zinc-400 hover:border-white/15 hover:text-white'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>

            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredGames.map((game) => (
                  <article
                    key={game.id}
                    className="group overflow-hidden rounded-xl border border-white/[0.07] bg-[#111216] shadow-[0_8px_28px_rgba(0,0,0,.12)] transition duration-300 hover:-translate-y-1 hover:border-[#ff5533]/35 hover:shadow-[0_18px_44px_rgba(0,0,0,.28)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <button
                        type="button"
                        aria-label={`${favorites.includes(game.id) ? 'Remove' : 'Add'} ${game.title} ${favorites.includes(game.id) ? 'from' : 'to'} favorites`}
                        onClick={() => toggleFavorite(game.id)}
                        className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full backdrop-blur transition ${
                          favorites.includes(game.id)
                            ? 'bg-[#ff5533] text-white'
                            : 'bg-black/45 text-white hover:bg-black/70'
                        }`}
                      >
                        <Heart
                          size={16}
                          fill={favorites.includes(game.id) ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                    <div className="flex items-center px-4 py-4">
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-semibold">{game.title}</h3>
                        <p className="mt-1 text-xs text-zinc-500">{game.genre}</p>
                      </div>
                      <div className="ml-auto flex items-center gap-3 pl-3">
                        <span className="flex items-center gap-1 text-xs text-zinc-300">
                          <Star size={12} fill="#f7bd42" className="text-[#f7bd42]" />
                          {game.rating}
                        </span>
                        <span className="text-sm font-semibold">{game.price}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="grid min-h-56 place-items-center rounded-xl border border-dashed border-white/[0.08] text-center">
                <div>
                  <Search size={24} className="mx-auto text-zinc-600" />
                  <p className="mt-3 text-sm text-zinc-400">No games found</p>
                </div>
              </div>
            )}
          </section>

          <footer className="mt-14 border-t border-white/[0.07] pb-3 pt-6">
            <div className="flex flex-col gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Game Vault. Made with care by <a className="text-zinc-300 transition hover:text-[#ff8065]" href="https://github.com/okazlan78-byte" target="_blank" rel="noreferrer">okazlan78-byte</a>.</p>
              <p className="max-w-xl leading-5 sm:text-right">GameVault is an independent fan project. Game titles and trademarks belong to their respective publishers.</p>
            </div>
          </footer>
        </section>
      </div>
    </main>
  )
}

export default App
