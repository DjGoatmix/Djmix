import { AudioLines, Clock3, Heart, Pause, Play, Search } from 'lucide-react'
import { useAudio } from '../context/AudioContext.jsx'
import { formatTime } from '../data/tracks.js'

function Equalizer() {
  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
      <span className="h-full w-[3px] origin-bottom animate-eq rounded-full bg-brand" />
      <span
        className="h-full w-[3px] origin-bottom animate-eq rounded-full bg-brand"
        style={{ animationDelay: '0.2s' }}
      />
      <span
        className="h-full w-[3px] origin-bottom animate-eq rounded-full bg-brand"
        style={{ animationDelay: '0.4s' }}
      />
    </span>
  )
}

function TrackRow({ track, index, list }) {
  const { currentTrack, isPlaying, playAt, togglePlay, likedIds, toggleLike } = useAudio()
  const isCurrent = currentTrack?.id === track.id
  const liked = likedIds.has(track.id)

  const handlePlay = () => {
    if (isCurrent) togglePlay()
    else playAt(index, list)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handlePlay}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handlePlay()
        }
      }}
      className="group grid cursor-pointer grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand/60 md:grid-cols-[24px_minmax(0,5fr)_minmax(0,4fr)_44px_56px] md:px-4"
    >
      {/* Índice / ecualizador */}
      <div className="flex h-5 items-center justify-center">
        {isCurrent && isPlaying ? (
          <Equalizer />
        ) : (
          <>
            <span
              className={`text-sm tabular-nums group-hover:hidden ${
                isCurrent ? 'text-brand' : 'text-zinc-500'
              }`}
            >
              {index + 1}
            </span>
            <Play size={14} fill="currentColor" className="hidden text-white group-hover:block" />
          </>
        )}
      </div>

      {/* Título */}
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={track.cover}
          alt=""
          loading="lazy"
          className="h-10 w-10 shrink-0 rounded object-cover"
        />
        <div className="min-w-0">
          <p
            className={`truncate text-sm font-medium ${
              isCurrent ? 'text-brand' : 'text-white'
            }`}
          >
            {track.title}
          </p>
          <p className="truncate text-xs text-zinc-400">{track.artist}</p>
        </div>
      </div>

      {/* Álbum */}
      <p className="hidden truncate text-sm text-zinc-400 md:block">{track.album}</p>

      {/* Favorito */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          toggleLike(track.id)
        }}
        aria-label={liked ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        className={`hidden justify-self-end transition md:block ${
          liked
            ? 'text-brand opacity-100'
            : 'text-zinc-400 opacity-0 hover:text-white group-hover:opacity-100'
        }`}
      >
        <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
      </button>

      {/* Duración */}
      <span className="justify-self-end text-sm tabular-nums text-zinc-400">
        {formatTime(track.duration)}
      </span>
    </div>
  )
}

export default function TrackList({ tracks: list, playlist, searching, query, onQueryChange, searchRef }) {
  const { currentTrack, isPlaying, playAt, togglePlay, queue } = useAudio()
  const accent = currentTrack?.color ?? '#1DB954'
  const isCurrentContext = list.length > 0 && list === queue
  const totalMinutes = Math.round(list.reduce((acc, t) => acc + t.duration, 0) / 60)

  const handleMainPlay = () => {
    if (list.length === 0) return
    if (isCurrentContext) togglePlay()
    else playAt(0, list)
  }

  return (
    <div className="min-h-full animate-fade-in pb-8">
      {/* Barra superior fija */}
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/5 bg-base/80 px-4 py-3 backdrop-blur-xl md:px-8">
        <div className="flex items-center gap-2 md:hidden">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-black">
            <AudioLines size={16} strokeWidth={2.5} />
          </span>
          <span className="text-base font-extrabold tracking-tight">Aurora</span>
        </div>

        <div className="relative ml-auto w-full max-w-[220px] sm:max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar canciones, artistas…"
            aria-label="Buscar en el catálogo"
            className="w-full rounded-full border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-brand/60 focus:bg-white/10"
          />
        </div>
      </div>

      {/* Cabecera con degradado dinámico */}
      <header
        className="px-4 pb-6 pt-8 md:px-8 md:pt-12"
        style={{
          background: `linear-gradient(180deg, ${accent}59 0%, ${accent}14 55%, rgba(18,18,18,0) 100%)`,
        }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
          <img
            src={(list[0]?.coverHi ?? list[0]?.cover) || undefined}
            alt={`Portada de ${searching ? 'resultados' : playlist.name}`}
            className="h-28 w-28 rounded-xl object-cover shadow-2xl shadow-black/60 sm:h-40 sm:w-40 md:h-44 md:w-44"
          />
          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-300">
              {searching ? 'Búsqueda' : 'Playlist'}
            </p>
            <h1 className="mb-3 truncate text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
              {searching ? `Resultados: ${query}` : playlist.name}
            </h1>
            {!searching && (
              <p className="mb-3 max-w-xl text-sm text-zinc-300">{playlist.description}</p>
            )}
            <p className="text-xs font-medium text-zinc-400">
              <span className="font-bold text-white">Aurora</span>
              {' · '}
              {list.length} canciones · {totalMinutes} min aprox.
            </p>
          </div>
        </div>
      </header>

      {/* Acciones */}
      <div className="flex items-center gap-4 px-4 py-4 md:px-8">
        <button
          onClick={handleMainPlay}
          disabled={list.length === 0}
          aria-label={isCurrentContext && isPlaying ? 'Pausar' : 'Reproducir todo'}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-black shadow-xl shadow-brand/25 transition hover:scale-105 hover:bg-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40 md:h-14 md:w-14"
        >
          {isCurrentContext && isPlaying ? (
            <Pause size={22} fill="currentColor" />
          ) : (
            <Play size={22} fill="currentColor" className="ml-0.5" />
          )}
        </button>
        <p className="text-sm text-zinc-400">
          {isCurrentContext && isPlaying ? 'Sonando ahora' : 'Reproducir todo'}
        </p>
      </div>

      {/* Lista de canciones */}
      {list.length === 0 ? (
        <div className="mx-4 animate-slide-up rounded-xl border border-dashed border-white/10 px-6 py-16 text-center md:mx-8">
          <p className="mb-1 text-lg font-bold text-white">Sin resultados</p>
          <p className="text-sm text-zinc-400">
            No encontramos nada para «{query}». Prueba con otro término.
          </p>
        </div>
      ) : (
        <div className="px-2 md:px-4">
          <div className="mb-2 grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 border-b border-white/5 px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500 md:grid-cols-[24px_minmax(0,5fr)_minmax(0,4fr)_44px_56px] md:px-4">
            <span>#</span>
            <span>Título</span>
            <span className="hidden md:block">Álbum</span>
            <span className="hidden md:block" aria-hidden="true" />
            <Clock3 size={14} className="justify-self-end" aria-label="Duración" />
          </div>

          {list.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} list={list} />
          ))}
        </div>
      )}
    </div>
  )
}
