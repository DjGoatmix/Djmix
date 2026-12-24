import { AudioLines, Home, Library, ListMusic, Search } from 'lucide-react'

export default function Sidebar({ playlists, activeId, onSelect, onHome, onSearch }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-2 bg-base p-2 md:flex lg:w-72">
      {/* Marca + navegación */}
      <div className="rounded-xl bg-surface px-4 py-5">
        <div className="mb-6 flex items-center gap-2.5 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-black">
            <AudioLines size={18} strokeWidth={2.5} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white">Aurora</span>
        </div>

        <nav className="flex flex-col gap-1">
          <button
            onClick={onHome}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand/60"
          >
            <Home size={20} />
            Inicio
          </button>
          <button
            onClick={onSearch}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand/60"
          >
            <Search size={20} />
            Buscar
          </button>
        </nav>
      </div>

      {/* Biblioteca */}
      <div className="flex min-h-0 flex-1 flex-col rounded-xl bg-surface px-3 py-4">
        <div className="mb-2 flex items-center gap-2 px-2 text-zinc-400">
          <Library size={18} />
          <span className="text-xs font-bold uppercase tracking-widest">Tu biblioteca</span>
        </div>

        <ul className="flex min-h-0 flex-col gap-0.5 overflow-y-auto">
          {playlists.map((pl) => {
            const active = pl.id === activeId
            return (
              <li key={pl.id}>
                <button
                  onClick={() => onSelect(pl.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand/60 ${
                    active
                      ? 'bg-highlight text-white'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <ListMusic size={18} className={active ? 'shrink-0 text-brand' : 'shrink-0'} />
                  <span className="truncate">{pl.name}</span>
                  <span className="ml-auto shrink-0 text-xs tabular-nums text-zinc-500">
                    {pl.trackIds.length}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <p className="mt-auto px-2 pt-4 text-[11px] leading-relaxed text-zinc-600">
          Audio: SoundHelix — pistas generativas libres de derechos.
        </p>
      </div>
    </aside>
  )
}
