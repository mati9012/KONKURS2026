'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { PAPER_GRAIN, PARCHMENT_FILL, PARCHMENT_SHADOW } from '@/components/ui/parchment'
import { PLACES } from '@/content/places'
import { FIRST_PLACE, LATE_PLACES, LATE_PLACES_STAMPS } from '@/lib/journey'
import { useJourneyStore } from '@/store/journey-store'

const FREE_PLACES = PLACES.filter(
  (place) => place.id !== FIRST_PLACE && !LATE_PLACES.includes(place.id),
)
  .map((place) => place.name)
  .join(', ')

const STEPS = [
  {
    title: 'Zacznij od Zamościa',
    text: 'Kliknij Zamość na mapie. Pozostałe miasta otworzą się, gdy zdobędziesz tam pierwszą pieczęć.',
  },
  {
    title: 'Zwiedzaj w dowolnej kolejności',
    text: `Potem wybieraj miasta, jak chcesz: ${FREE_PLACES}. Za każde ukończone miasto dostajesz pieczęć do Paszportu Lubelskiego.`,
  },
  {
    title: 'Chełm',
    text: `Gdy zbierzesz ${LATE_PLACES_STAMPS} pieczęci, otworzą się Chełm i Lublin. Najpierw odwiedź Chełm.`,
  },
  {
    title: 'Na koniec Lublin',
    text: 'Lublin zostaw na sam koniec. Tam przed Trybunałem Koronnym czeka rozprawa z diabłem.',
  },
]

function HowToPlayCard({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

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
        aria-label="Jak grać"
        className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl px-5 pt-6 pb-5 sm:px-8"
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
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-[#8a5a2b] uppercase">
              Wyprawa przez Lubelskie
            </p>
            <h2 className="font-display text-3xl font-bold text-[#4a2f1a] sm:text-4xl">Jak grać</h2>
          </div>
          <button
            type="button"
            className="rounded-full bg-[#1f5c50] px-4 py-1.5 text-sm font-bold text-[#f6e7c8] shadow hover:bg-[#2a7363]"
            onClick={onClose}
          >
            Zamknij
          </button>
        </header>
        <ol className="mt-5 flex flex-col gap-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-[#b8894f] bg-[#8e1f1f] font-display text-lg font-bold text-[#f6e7c8]">
                {index + 1}
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[#4a2f1a]">{step.title}</p>
                <p className="text-sm leading-snug font-semibold text-[#6b4a2e]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </motion.section>
    </motion.div>
  )
}

export function HowToPlay() {
  const open = useJourneyStore((state) => state.helpOpen)
  const showHelp = useJourneyStore((state) => state.showHelp)

  return (
    <AnimatePresence>{open && <HowToPlayCard onClose={() => showHelp(false)} />}</AnimatePresence>
  )
}
