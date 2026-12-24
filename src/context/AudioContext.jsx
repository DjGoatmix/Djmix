import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { tracks as catalog } from '../data/tracks.js'

const AudioStateContext = createContext(null)

export function AudioProvider({ children }) {
  const audioRef = useRef(null)
  if (audioRef.current === null) {
    const element = new Audio()
    element.preload = 'metadata'
    audioRef.current = element
  }
  const audio = audioRef.current

  const [queue, setQueue] = useState(catalog)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [loop, setLoop] = useState('off') // 'off' | 'all' | 'one'
  const [volume, setVolumeState] = useState(0.8)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [likedIds, setLikedIds] = useState(() => new Set())

  // true = el usuario quiere que suene (se usa tras cargar una nueva pista)
  const intentRef = useRef(false)
  const stateRef = useRef({ queue, currentIndex, shuffle, loop })
  const handlersRef = useRef({})

  useEffect(() => {
    stateRef.current = { queue, currentIndex, shuffle, loop }
  }, [queue, currentIndex, shuffle, loop])

  const currentTrack = queue[currentIndex] ?? null

  // ---------- Controles básicos ----------

  const togglePlay = useCallback(() => {
    const s = stateRef.current
    if (!audio.src && s.queue[s.currentIndex]) {
      audio.src = s.queue[s.currentIndex].src
    }
    if (audio.paused) {
      if (audio.ended) audio.currentTime = 0
      intentRef.current = true
      audio.play().catch(() => setIsPlaying(false))
    } else {
      intentRef.current = false
      audio.pause()
    }
  }, [audio])

  const playAt = useCallback(
    (index, list) => {
      const s = stateRef.current
      const target = list ?? s.queue
      if (target === s.queue && index === s.currentIndex) {
        togglePlay()
        return
      }
      intentRef.current = true
      if (target !== s.queue) setQueue(target)
      setCurrentIndex(index)
    },
    [togglePlay],
  )

  const next = useCallback(
    (auto = false) => {
      const s = stateRef.current
      const len = s.queue.length
      if (len === 0) return

      let nextIndex
      if (s.shuffle && len > 1) {
        do {
          nextIndex = Math.floor(Math.random() * len)
        } while (nextIndex === s.currentIndex)
      } else {
        nextIndex = s.currentIndex + 1
        if (nextIndex >= len) {
          if (auto && s.loop === 'off') {
            intentRef.current = false
            return // fin de la cola: se detiene
          }
          nextIndex = 0
        }
      }

      intentRef.current = true
      if (nextIndex === s.currentIndex) {
        audio.currentTime = 0
        audio.play().catch(() => {})
      } else {
        setCurrentIndex(nextIndex)
      }
    },
    [audio],
  )

  const prev = useCallback(() => {
    const s = stateRef.current
    if (s.queue.length === 0) return

    // Comportamiento tipo Spotify: si llevan más de 3 s, reinicia la pista
    if (audio.currentTime > 3) {
      audio.currentTime = 0
      setProgress(0)
      return
    }

    const prevIndex = (s.currentIndex - 1 + s.queue.length) % s.queue.length
    intentRef.current = true
    if (prevIndex === s.currentIndex) {
      audio.currentTime = 0
      audio.play().catch(() => {})
    } else {
      setCurrentIndex(prevIndex)
    }
  }, [audio])

  const seek = useCallback(
    (time) => {
      if (!Number.isFinite(time)) return
      audio.currentTime = Math.max(0, time)
      setProgress(audio.currentTime)
    },
    [audio],
  )

  const setVolume = useCallback(
    (value) => {
      const clamped = Math.min(1, Math.max(0, value))
      audio.volume = clamped
      setVolumeState(clamped)
    },
    [audio],
  )

  const toggleShuffle = useCallback(() => setShuffle((s) => !s), [])

  const cycleLoop = useCallback(
    () => setLoop((l) => (l === 'off' ? 'all' : l === 'all' ? 'one' : 'off')),
    [],
  )

  const toggleLike = useCallback((id) => {
    setLikedIds((prevSet) => {
      const nextSet = new Set(prevSet)
      if (nextSet.has(id)) nextSet.delete(id)
      else nextSet.add(id)
      return nextSet
    })
  }, [])

  // ---------- Carga de pista al cambiar cola o índice ----------

  useEffect(() => {
    const track = queue[currentIndex]
    if (!track) return
    if (audio.src !== track.src) {
      audio.src = track.src
      setProgress(0)
      setDuration(0)
    }
    if (intentRef.current && audio.paused) {
      audio.play().catch(() => setIsPlaying(false))
    }
  }, [audio, queue, currentIndex])

  // ---------- Eventos del elemento <audio> ----------

  useEffect(() => {
    handlersRef.current = {
      ended: () => {
        const s = stateRef.current
        if (s.loop === 'one') {
          audio.currentTime = 0
          intentRef.current = true
          audio.play().catch(() => {})
        } else {
          next(true)
        }
      },
    }
  })

  useEffect(() => {
    const onTimeUpdate = () => {
      setProgress(audio.currentTime)
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration)
      }
    }
    const onLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    }
    const onPlay = () => {
      intentRef.current = true
      setIsPlaying(true)
    }
    const onPause = () => setIsPlaying(false)
    const onEnded = () => handlersRef.current.ended?.()

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [audio])

  // Volumen inicial y pausa al desmontar
  useEffect(() => {
    audio.volume = volume
    return () => audio.pause()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audio])

  // ---------- Controles multimedia del SO (Media Session API) ----------

  useEffect(() => {
    if (!('mediaSession' in navigator) || !currentTrack) return
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: currentTrack.artist,
        album: currentTrack.album,
        artwork: [
          { src: currentTrack.cover, sizes: '300x300', type: 'image/jpeg' },
          { src: currentTrack.coverHi, sizes: '512x512', type: 'image/jpeg' },
        ],
      })
    } catch {
      /* navegador sin soporte completo */
    }
  }, [currentTrack])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    const ms = navigator.mediaSession
    const bind = (action, handler) => {
      try {
        ms.setActionHandler(action, handler)
      } catch {
        /* acción no soportada */
      }
    }

    bind('play', () => {
      if (audio.paused) togglePlay()
    })
    bind('pause', () => {
      if (!audio.paused) togglePlay()
    })
    bind('previoustrack', () => prev())
    bind('nexttrack', () => next(false))
    bind('seekbackward', () => seek(Math.max(0, audio.currentTime - 10)))
    bind('seekforward', () => seek(audio.currentTime + 10))
    bind('seekto', (details) => {
      if (details.seekTime != null) seek(details.seekTime)
    })

    return () => {
      ;['play', 'pause', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward', 'seekto'].forEach(
        (action) => bind(action, null),
      )
    }
  }, [audio, togglePlay, prev, next, seek])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
  }, [isPlaying])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    if (typeof navigator.mediaSession.setPositionState !== 'function') return
    if (!Number.isFinite(duration) || duration <= 0) return
    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: 1,
        position: Math.min(progress, duration),
      })
    } catch {
      /* posición fuera de rango */
    }
  }, [progress, duration])

  // ---------- Valor del contexto ----------

  const value = useMemo(
    () => ({
      queue,
      currentIndex,
      currentTrack,
      isPlaying,
      shuffle,
      loop,
      volume,
      progress,
      duration,
      likedIds,
      playAt,
      togglePlay,
      next,
      prev,
      seek,
      setVolume,
      toggleShuffle,
      cycleLoop,
      toggleLike,
    }),
    [
      queue,
      currentIndex,
      currentTrack,
      isPlaying,
      shuffle,
      loop,
      volume,
      progress,
      duration,
      likedIds,
      playAt,
      togglePlay,
      next,
      prev,
      seek,
      setVolume,
      toggleShuffle,
      cycleLoop,
      toggleLike,
    ],
  )

  return <AudioStateContext.Provider value={value}>{children}</AudioStateContext.Provider>
}

export function useAudio() {
  const ctx = useContext(AudioStateContext)
  if (!ctx) throw new Error('useAudio debe usarse dentro de <AudioProvider>')
  return ctx
}
