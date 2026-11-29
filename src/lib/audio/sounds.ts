import { Howl } from 'howler'
import { useGameStore } from '@/store/game-store'

export type SoundId = 'click' | 'stamp' | 'whoosh' | 'correct' | 'wrong' | 'parchment'

const sounds = new Map<SoundId, Howl>()

export function audioUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/audio/${path}`
}

export function playSound(id: SoundId) {
  const sound = sounds.get(id) ?? new Howl({ src: [audioUrl(`sfx/${id}.mp3`)] })
  sounds.set(id, sound)
  sound.volume(useGameStore.getState().settings.sfxVolume)
  sound.play()
}
