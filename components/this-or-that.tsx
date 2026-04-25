'use client'

import { useState, useCallback, useEffect } from 'react'
import { Watch, WATCHES, pick } from '@/lib/watch-data'
import { Profile, recordChoice } from '@/lib/profile-store'
import { WatchImage } from './watch-image'
import { showToast } from './watch-toast'

interface ThisOrThatProps {
  profile: Profile
  onChoice: (watch: Watch) => void
  onProfileReady: () => void
}

export function ThisOrThat({ profile, onChoice, onProfileReady }: ThisOrThatProps) {
  const [mode, setMode] = useState<2 | 4>(2)
  const [watches, setWatches] = useState<Watch[]>([])
  const [chosen, setChosen] = useState(false)
  const [chosenIdx, setChosenIdx] = useState<number | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [flipKey, setFlipKey] = useState(0)

  const generateRound = useCallback(() => {
    const newWatches: Watch[] = []
    const usedBrands = new Set<string>()
    let tries = 0

    while (newWatches.length < mode && tries++ < 300) {
      const w = pick(WATCHES)
      if (!usedBrands.has(w.brand)) {
        usedBrands.add(w.brand)
        newWatches.push(w)
      }
    }

    setWatches(newWatches)
    setChosen(false)
    setChosenIdx(null)
    setFlipKey(k => k + 1)
  }, [mode])

  useEffect(() => {
    generateRound()
  }, [mode])

  const handleModeChange = (newMode: 2 | 4) => {
    setMode(newMode)
  }

  const handleChoice = (idx: number) => {
    if (chosen) return
    setChosen(true)
    setChosenIdx(idx)
    
    const w = watches[idx]
    onChoice(w)
    showToast(w.model, w.brand)

    if (profile.choices.length + 1 >= 3) {
      setShowHint(true)
      onProfileReady()
    }
  }

  const nextRound = () => {
    generateRound()
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-5 py-10 md:px-10 md:py-16">
      {/* Mode bar */}
      <div className="flex mb-9 border border-wr-border-s rounded-sm overflow-hidden bg-wr-bg2">
        <button
          onClick={() => handleModeChange(2)}
          className={`px-6 py-2 font-serif text-lg font-light tracking-wide border-none cursor-pointer transition-colors ${
            mode === 2 ? 'bg-wr-surface text-wr-text' : 'bg-transparent text-wr-text-dim'
          }`}
        >
          2
        </button>
        <button
          onClick={() => handleModeChange(4)}
          className={`px-6 py-2 font-serif text-lg font-light tracking-wide border-l border-wr-border-s cursor-pointer transition-colors ${
            mode === 4 ? 'bg-wr-surface text-wr-text' : 'bg-transparent text-wr-text-dim'
          }`}
        >
          4
        </button>
      </div>

      {/* Arena */}
      <div className={`flex items-stretch justify-center w-full ${mode === 4 ? 'max-w-[1240px] flex-wrap' : 'max-w-[920px]'}`}>
        {watches.map((watch, i) => (
          <div key={`${flipKey}-${i}`} className="contents">
            {i > 0 && mode === 2 && (
              <div className="flex flex-col items-center justify-center px-2.5 flex-shrink-0">
                <div className="w-px flex-1 max-h-24 bg-gradient-to-b from-transparent via-wr-border-s to-transparent" />
                <span className="font-serif text-sm font-light text-wr-text-dim tracking-wider">vs</span>
                <div className="w-px flex-1 max-h-24 bg-gradient-to-b from-transparent via-wr-border-s to-transparent" />
              </div>
            )}
            <div
              onClick={() => handleChoice(i)}
              className={`flex-1 flex flex-col items-center cursor-pointer p-4 md:p-6 border border-wr-border bg-wr-bg2 relative overflow-hidden transition-all duration-200 animate-flip-in
                ${mode === 4 ? 'min-w-[calc(50%-1px)] md:min-w-0' : ''}
                ${i > 0 && mode === 2 ? '' : ''}
                ${i > 0 && mode === 4 ? 'border-l-0 max-md:border-l max-md:border-t-0' : ''}
                ${chosen && chosenIdx === i ? 'animate-win-flash' : ''}
                ${chosen && chosenIdx !== i ? 'animate-lose-fade pointer-events-none' : ''}
                ${!chosen ? 'hover:border-wr-border-s hover:bg-wr-bg3 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(60,45,30,0.1)] hover:z-10' : ''}
              `}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-wr-amber/15 to-transparent" />
              
              <div className={`w-full transition-transform duration-300 ${!chosen ? 'group-hover:scale-[1.025]' : ''} ${mode === 4 ? 'max-w-[200px]' : 'max-w-[280px]'}`}>
                <div className="w-full aspect-square relative rounded-sm overflow-hidden bg-wr-bg3 shadow-[0_3px_18px_rgba(60,45,30,0.1)]">
                  <WatchImage brand={watch.brand} model={watch.model} />
                </div>
              </div>

              <div className="text-center mt-4">
                <div className="text-[0.42rem] tracking-[0.5em] uppercase text-wr-text-dim font-light mb-1">
                  {watch.brand}
                </div>
                <div className={`font-serif font-light text-wr-text leading-tight ${mode === 4 ? 'text-sm md:text-base' : 'text-base md:text-xl'}`}>
                  {watch.model}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-col items-center gap-3">
        {chosen && (
          <button
            onClick={nextRound}
            className="font-sans text-[0.47rem] tracking-[0.46em] uppercase font-light py-3 px-10 cursor-pointer rounded-sm transition-all border border-wr-border-s bg-transparent text-wr-text-mid hover:-translate-y-px hover:border-wr-amber-dk hover:text-wr-amber"
          >
            Next Pairing
          </button>
        )}
        {showHint && (
          <span className="text-[0.41rem] tracking-[0.4em] uppercase text-wr-text-dim font-light flex items-center gap-2 animate-fade-up">
            Your profile is ready below
            <span className="text-[0.65rem] opacity-50">↓</span>
          </span>
        )}
      </div>
    </section>
  )
}
