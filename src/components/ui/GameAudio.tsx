'use client'

import { Howl } from 'howler'
import { useEffect, useRef } from 'react'
import { audioUrl, playSound } from '@/lib/audio/sounds'
import { FINAL_PLACE } from '@/lib/journey'
import { useGameStore } from '@/store/game-store'
import { useJourneyStore } from '@/store/journey-store'

type Track = 'map' | 'trial' | 'ending'

const FADE_MS = 900

function useMusic() {
  const unlocked = useGameStore((state) => state.started || state.introSeen)
  const volume = useGameStore((state) => state.settings.musicVolume)
  const track = useJourneyStore((state): Track => {
    if (state.endingOpen) return 'ending'
    if (state.placeId === FINAL_PLACE && state.phase === 'play') return 'trial'
    return 'map'
  })
  const playing = useRef<Howl | null>(null)

  useEffect(() => {
    if (!unlocked) return
    const music = new Howl({ src: [audioUrl(`music/${track}.mp3`)], loop: track !== 'ending' })
    music.volume(0)
    music.play()
    music.fade(0, useGameStore.getState().settings.musicVolume, FADE_MS)
    playing.current = music
    return () => {
      music.fade(music.volume(), 0, FADE_MS)
      music.once('fade', () => music.unload())
    }
  }, [unlocked, track])

  useEffect(() => {
    playing.current?.volume(volume)
  }, [volume])
}

function useButtonClicks() {
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest('button')) playSound('click')
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])
}

function useFlightWhoosh() {
  const placeId = useJourneyStore((state) => state.placeId)

  useEffect(() => {
    if (placeId) playSound('whoosh')
  }, [placeId])
}

export function GameAudio() {
  useMusic()
  useButtonClicks()
  useFlightWhoosh()
  return null
}
