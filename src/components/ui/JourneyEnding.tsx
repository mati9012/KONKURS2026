'use client'

import { AnimatePresence, motion } from 'motion/react'
import { PAPER_GRAIN, PARCHMENT_FILL, PARCHMENT_SHADOW } from '@/components/ui/parchment'
import { PlaceStamp } from '@/components/ui/PlaceStamp'
import { PLACES } from '@/content/places'
import { FINAL_PLACE } from '@/lib/journey'
import { useGameStore } from '@/store/game-store'
import { useJourneyStore } from '@/store/journey-store'

const FINAL_PLACE_NAME = PLACES.find((place) => place.id === FINAL_PLACE)?.name ?? FINAL_PLACE

function EndingCard() {
  const stamps = useGameStore((state) => state.stamps)
  const resetProgress = useGameStore((state) => state.reset)
  const showEnding = useJourneyStore((state) => state.showEnding)
  const showPassport = useJourneyStore((state) => state.showPassport)
  const restartJourney = useJourneyStore((state) => state.restart)
  const missing = PLACES.filter((place) => !stamps[place.id]).map((place) => place.name)
  const count = PLACES.length - missing.length

  function openPassport() {
    showEnding(false)
    showPassport(true)
  }

  function restart() {
    resetProgress()
    restartJourney()
  }

  return (
    <motion.div
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#2a1d3d]/65 p-3 backdrop-blur-[3px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.section
        role="dialog"
        aria-label="Koniec wyprawy"
        className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl px-5 pt-6 pb-6 text-center sm:px-10"
        style={{
          backgroundImage: `${PAPER_GRAIN}, ${PARCHMENT_FILL}`,
          boxShadow: `${PARCHMENT_SHADOW}, 0 24px 60px rgba(40, 25, 70, 0.5)`,
        }}
        initial={{ y: 40, rotate: -3, scale: 0.9 }}
        animate={{ y: 0, rotate: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      >
        <p className="font-display text-xs font-semibold tracking-[0.3em] text-[#8a5a2b] uppercase">
          Wyprawa przez Lubelskie
        </p>
        <h2 className="font-display text-4xl font-bold text-[#4a2f1a] sm:text-5xl">
          Koniec wyprawy
        </h2>
        <motion.div
          className="mx-auto mt-4 w-36 sm:w-44"
          initial={{ opacity: 0, scale: 2.2, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: -8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.4 }}
        >
          <PlaceStamp name={FINAL_PLACE_NAME} earned className="w-full" />
        </motion.div>
        <p className="mt-4 text-base leading-snug font-semibold text-[#6b4a2e]">
          Diabeł przegrał rozprawę przed Trybunałem Koronnym, a dusza Lubelszczyzny wróciła na swoje
          miejsce.
        </p>
        <p className="mt-3 font-display text-xl font-bold text-[#8e1f1f]">
          Zebrane pieczęcie: {count} / {PLACES.length}
        </p>
        <p className="mt-1 text-sm leading-snug font-semibold text-[#6b4a2e]">
          {missing.length === 0
            ? 'Masz komplet pieczęci w Paszporcie Lubelskim. Gratulacje!'
            : `Na mapie czekają jeszcze: ${missing.join(', ')}. Możesz tam wrócić w każdej chwili.`}
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className="flex-1 rounded-full bg-[#1f5c50] px-4 py-2 text-sm font-bold text-[#f6e7c8] shadow hover:bg-[#2a7363]"
            onClick={openPassport}
          >
            Zobacz paszport
          </button>
          <button
            type="button"
            className="flex-1 rounded-full border-2 border-[#b8894f] bg-[#f6e7c8] px-4 py-2 text-sm font-bold text-[#4a2f1a] hover:bg-[#fff1d6]"
            onClick={() => showEnding(false)}
          >
            Wróć na mapę
          </button>
          <button
            type="button"
            className="flex-1 rounded-full bg-[#8e1f1f] px-4 py-2 text-sm font-bold text-[#f6e7c8] shadow hover:bg-[#a52a2a]"
            onClick={restart}
          >
            Zagraj od nowa
          </button>
        </div>
      </motion.section>
    </motion.div>
  )
}

export function JourneyEnding() {
  const open = useJourneyStore((state) => state.endingOpen)

  return <AnimatePresence>{open && <EndingCard />}</AnimatePresence>
}
