'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { PAPER_GRAIN, PARCHMENT_FILL, PARCHMENT_SHADOW } from '@/components/ui/parchment'
import type { Quality } from '@/store/game-store'
import { useGameStore } from '@/store/game-store'
import { useJourneyStore } from '@/store/journey-store'

const QUALITY_OPTIONS: { value: Quality; label: string }[] = [
  { value: 'high', label: 'Wysoka' },
  { value: 'low', label: 'Niska' },
]

const VOLUME_CHANNELS = [
  { id: 'musicVolume', label: 'Muzyka' },
  { id: 'sfxVolume', label: 'Głosy i efekty' },
] as const

function SettingsCard({ onClose }: { onClose: () => void }) {
  const volume = useGameStore((state) => state.settings.sfxVolume)
  const musicVolume = useGameStore((state) => state.settings.musicVolume)
  const quality = useGameStore((state) => state.settings.quality)
  const setVolume = useGameStore((state) => state.setVolume)
  const setQuality = useGameStore((state) => state.setQuality)
  const resetProgress = useGameStore((state) => state.reset)
  const restartJourney = useJourneyStore((state) => state.restart)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function restart() {
    resetProgress()
    restartJourney()
  }

  return (
    <motion.div
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#2a1d3d]/55 p-3 backdrop-blur-[2px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        role="dialog"
        aria-label="Ustawienia"
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl px-5 pt-6 pb-5 sm:px-8"
        style={{
          backgroundImage: `${PAPER_GRAIN}, ${PARCHMENT_FILL}`,
          boxShadow: `${PARCHMENT_SHADOW}, 0 24px 60px rgba(40, 25, 70, 0.45)`,
        }}
        initial={{ y: 30, rotate: -2, scale: 0.96 }}
        animate={{ y: 0, rotate: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.96 }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4">
          <h2 className="font-display text-3xl font-bold text-[#4a2f1a] sm:text-4xl">Ustawienia</h2>
          <button
            type="button"
            className="rounded-full bg-[#1f5c50] px-4 py-1.5 text-sm font-bold text-[#f6e7c8] shadow hover:bg-[#2a7363]"
            onClick={onClose}
          >
            Zamknij
          </button>
        </header>

        {VOLUME_CHANNELS.map((channel) => {
          const value = channel.id === 'musicVolume' ? musicVolume : volume
          return (
            <label key={channel.id} className="mt-5 block">
              <span className="font-display text-lg font-bold text-[#4a2f1a]">
                {channel.label}: {Math.round(value * 100)}%
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={value}
                onChange={(event) => setVolume(channel.id, Number(event.target.value))}
                className="mt-2 w-full accent-[#8e1f1f]"
              />
            </label>
          )
        })}

        <fieldset className="mt-5">
          <legend className="font-display text-lg font-bold text-[#4a2f1a]">Jakość grafiki</legend>
          <div className="mt-2 flex gap-2">
            {QUALITY_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={quality === option.value}
                className="flex-1 rounded-full border-2 border-[#b8894f] px-4 py-1.5 text-sm font-bold text-[#4a2f1a] aria-pressed:bg-[#8e1f1f] aria-pressed:text-[#f6e7c8]"
                onClick={() => setQuality(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 border-t border-[#b8894f]/50 pt-4">
          {confirming ? (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-[#6b4a2e]">
                Stracisz wszystkie pieczęcie i zaczniesz wyprawę od początku. Na pewno?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-full bg-[#8e1f1f] px-4 py-1.5 text-sm font-bold text-[#f6e7c8] shadow"
                  onClick={restart}
                >
                  Tak, od nowa
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-full border-2 border-[#b8894f] px-4 py-1.5 text-sm font-bold text-[#4a2f1a]"
                  onClick={() => setConfirming(false)}
                >
                  Anuluj
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="w-full rounded-full border-2 border-[#8e1f1f] px-4 py-1.5 text-sm font-bold text-[#8e1f1f]"
              onClick={() => setConfirming(true)}
            >
              Zacznij wyprawę od nowa
            </button>
          )}
        </div>
      </motion.section>
    </motion.div>
  )
}

export function Settings() {
  const open = useJourneyStore((state) => state.settingsOpen)
  const showSettings = useJourneyStore((state) => state.showSettings)

  return (
    <AnimatePresence>
      {open && <SettingsCard onClose={() => showSettings(false)} />}
    </AnimatePresence>
  )
}
