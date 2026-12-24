export const tracks = [
  {
    id: 'aurora-01',
    title: 'Neon Horizon',
    artist: 'SoundHelix',
    album: 'Synthetic Dreams',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/aurora-neon/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-neon/512/512',
    duration: 372,
    color: '#8B5CF6',
  },
  {
    id: 'aurora-02',
    title: 'Midnight Drive',
    artist: 'SoundHelix',
    album: 'Night Lines',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/aurora-midnight/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-midnight/512/512',
    duration: 425,
    color: '#22D3EE',
  },
  {
    id: 'aurora-03',
    title: 'Crystal Rain',
    artist: 'SoundHelix',
    album: 'Prisma',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/aurora-crystal/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-crystal/512/512',
    duration: 343,
    color: '#FB7185',
  },
  {
    id: 'aurora-04',
    title: 'Solar Pulse',
    artist: 'SoundHelix',
    album: 'Solar Pulse',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    cover: 'https://picsum.photos/seed/aurora-solar/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-solar/512/512',
    duration: 353,
    color: '#F59E0B',
  },
  {
    id: 'aurora-05',
    title: 'Electric Meadow',
    artist: 'SoundHelix',
    album: 'Field Notes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    cover: 'https://picsum.photos/seed/aurora-meadow/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-meadow/512/512',
    duration: 424,
    color: '#34D399',
  },
  {
    id: 'aurora-06',
    title: 'Gravity Wave',
    artist: 'SoundHelix',
    album: 'Event Horizon',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    cover: 'https://picsum.photos/seed/aurora-gravity/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-gravity/512/512',
    duration: 326,
    color: '#818CF8',
  },
  {
    id: 'aurora-07',
    title: 'Velvet Circuit',
    artist: 'SoundHelix',
    album: 'Velvet Circuit',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    cover: 'https://picsum.photos/seed/aurora-velvet/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-velvet/512/512',
    duration: 398,
    color: '#E879F9',
  },
  {
    id: 'aurora-08',
    title: 'Afterglow',
    artist: 'SoundHelix',
    album: 'Dawn Tapes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    cover: 'https://picsum.photos/seed/aurora-afterglow/300/300',
    coverHi: 'https://picsum.photos/seed/aurora-afterglow/512/512',
    duration: 335,
    color: '#A3E635',
  },
]

export const playlists = [
  {
    id: 'todos',
    name: 'Todos los temas',
    description:
      'El catálogo completo de Aurora: sintetizadores generativos libres de derechos para acompañar tu día.',
    trackIds: [
      'aurora-01',
      'aurora-02',
      'aurora-03',
      'aurora-04',
      'aurora-05',
      'aurora-06',
      'aurora-07',
      'aurora-08',
    ],
  },
  {
    id: 'energia',
    name: 'Energía sintética',
    description: 'Pulsos rápidos y bajos marcados para entrenar, correr o arrancar la mañana.',
    trackIds: ['aurora-01', 'aurora-03', 'aurora-05', 'aurora-07'],
  },
  {
    id: 'enfoque',
    name: 'Enfoque profundo',
    description: 'Texturas largas y hipnóticas para programar, estudiar o escribir sin distracciones.',
    trackIds: ['aurora-02', 'aurora-04', 'aurora-06', 'aurora-08'],
  },
  {
    id: 'noche',
    name: 'Noche neón',
    description: 'Luces de ciudad, sintetizadores terciopelo y un horizonte que nunca se apaga.',
    trackIds: ['aurora-01', 'aurora-04', 'aurora-06'],
  },
]

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${minutes}:${String(secs).padStart(2, '0')}`
}
