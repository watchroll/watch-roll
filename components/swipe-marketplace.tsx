'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Watch, WATCHES, SELLERS, CONDITIONS, fakePrice, formatPrice, dialBucket, materialBucket } from '@/lib/watch-data'
import { Profile } from '@/lib/profile-store'
import { WatchImage } from './watch-image'
import { showToast } from './watch-toast'

interface MarketWatch extends Watch {
  seller: string
  condition: string
  listPrice: string
  sponsored: boolean
}

interface SwipeMarketplaceProps {
  profile: Profile
}

function buildDeck(query: string, profile: Profile): MarketWatch[] {
  const q = query.toLowerCase().trim()
  let pool = q
    ? WATCHES.filter(w =>
        w.brand.toLowerCase().includes(q) ||
        w.model.toLowerCase().includes(q) ||
        formatPrice(fakePrice(w.brand, w.model)).includes(q) ||
        w.tags.some(t => t.includes(q))
      )
    : [...WATCHES]

  // Sort by profile match if user has preferences
  if (!q && profile.choices.length >= 3) {
    const { precious, practical } = profile
    pool.sort((a, b) => {
      const prefMaterial = precious > practical ? 'precious' : 'practical'
      const sa = materialBucket(a.material) === prefMaterial ? 1 : 0
      const sb = materialBucket(b.material) === prefMaterial ? 1 : 0
      return sb - sa
    })
  }

  return pool.map((w, i) => ({
    ...w,
    seller: SELLERS[i % SELLERS.length],
    condition: CONDITIONS[i % CONDITIONS.length],
    listPrice: formatPrice(fakePrice(w.brand, w.model)),
    sponsored: i < 3 && !q,
  }))
}

export function SwipeMarketplace({ profile }: SwipeMarketplaceProps) {
  const [query, setQuery] = useState('')
  const [deck, setDeck] = useState<MarketWatch[]>([])
  const [deckIdx, setDeckIdx] = useState(0)
  const [flyDirection, setFlyDirection] = useState<'left' | 'right' | null>(null)
  const [dragState, setDragState] = useState({ active: false, startX: 0, curX: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setDeck(buildDeck(query, profile))
    setDeckIdx(0)
  }, [query, profile])

  const remaining = deck.slice(deckIdx)
  const currentWatch = remaining[0]
  const hasMore = remaining.length > 0

  const swipeCard = useCallback((dir: 'left' | 'right') => {
    if (!currentWatch) return
    setFlyDirection(dir)
    if (dir === 'right') {
      showToast('♥ ' + currentWatch.model, currentWatch.brand)
    }
    setTimeout(() => {
      setFlyDirection(null)
      setDeckIdx(idx => idx + 1)
    }, 400)
  }, [currentWatch])

  const saveCard = useCallback(() => {
    if (!currentWatch) return
    showToast('★ Saved', currentWatch.brand + ' ' + currentWatch.model)
    swipeCard('right')
  }, [currentWatch, swipeCard])

  const resetDeck = () => {
    setDeckIdx(0)
  }

  // Drag handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (flyDirection) return
    setDragState({ active: true, startX: e.clientX, curX: 0 })
  }, [flyDirection])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (flyDirection) return
    setDragState({ active: true, startX: e.touches[0].clientX, curX: 0 })
  }, [flyDirection])

  const handleMove = useCallback((clientX: number) => {
    if (!dragState.active) return
    const x = clientX - dragState.startX
    setDragState(s => ({ ...s, curX: x }))
  }, [dragState.active, dragState.startX])

  const handleEnd = useCallback(() => {
    if (!dragState.active) return
    if (dragState.curX > 90) {
      swipeCard('right')
    } else if (dragState.curX < -90) {
      swipeCard('left')
    }
    setDragState({ active: false, startX: 0, curX: 0 })
  }, [dragState.active, dragState.curX, swipeCard])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX)
    const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX)
    const handleMouseUp = () => handleEnd()
    const handleTouchEnd = () => handleEnd()

    if (dragState.active) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove)
      document.addEventListener('touchend', handleTouchEnd)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [dragState.active, handleMove, handleEnd])

  const likeOpacity = Math.min(Math.max(dragState.curX / 100, 0), 1)
  const passOpacity = Math.min(Math.max(-dragState.curX / 100, 0), 1)

  return (
    <section className="py-20 px-5 md:px-10 max-w-[1160px] mx-auto border-t border-wr-border" id="marketSection">
      <p className="text-[0.44rem] tracking-[0.55em] uppercase text-wr-amber font-light mb-2.5">
        Available Now
      </p>
      <h2 className="font-serif text-3xl md:text-4xl font-light text-wr-text leading-tight">
        Find Your Watch
      </h2>
      <div className="w-9 h-px bg-wr-amber-dk my-3.5 opacity-50" />

      {/* Search */}
      <div className="flex gap-3.5 items-center mb-8 flex-wrap">
        <div className="flex-1 min-w-[200px] relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-wr-text-dim text-sm pointer-events-none">
            ⌕
          </span>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search brand, model, or price…"
            className="w-full py-2.5 px-4 pl-10 bg-wr-bg2 border border-wr-border-s text-wr-text font-sans text-sm font-light rounded-sm outline-none transition-all focus:border-wr-amber-dk focus:shadow-[0_0_0_3px_rgba(160,100,30,0.07)] placeholder:text-wr-text-dim"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none text-wr-text-dim cursor-pointer text-sm p-0.5"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Card stack */}
      <div className="flex flex-col items-center">
        <div className="relative w-full max-w-[480px] h-[540px] md:h-[540px]">
          {!hasMore && !query && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3.5">
              <div className="text-4xl opacity-20">◎</div>
              <p className="font-serif text-xl font-light text-wr-text-mid">
                You&apos;ve seen everything
              </p>
              <p className="text-sm font-light text-wr-text-dim">
                Check back soon for new listings
              </p>
              <button
                onClick={resetDeck}
                className="mt-1 font-sans text-[0.47rem] tracking-[0.46em] uppercase font-light py-3 px-10 cursor-pointer rounded-sm transition-all border border-wr-border-s bg-transparent text-wr-text-mid hover:-translate-y-px hover:border-wr-amber-dk hover:text-wr-amber"
              >
                Start Over
              </button>
            </div>
          )}

          {!hasMore && query && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="font-serif text-xl font-light text-wr-text-mid mb-1.5">
                No listings found
              </p>
              <p className="text-sm font-light text-wr-text-dim">
                Try a different brand or model
              </p>
            </div>
          )}

          {hasMore && remaining.slice(0, 3).reverse().map((watch, ri) => {
            const isTop = ri === Math.min(remaining.length, 3) - 1
            const depthClass = ri === 0 ? 'scale-[0.94] translate-y-[18px] brightness-[0.94]' 
              : ri === 1 ? 'scale-[0.97] translate-y-[9px] brightness-[0.97]' 
              : ''
            const zIndex = isTop ? 10 : ri

            return (
              <div
                key={`${watch.brand}-${watch.model}-${deckIdx + (Math.min(remaining.length, 3) - 1 - ri)}`}
                ref={isTop ? cardRef : undefined}
                className={`absolute inset-0 bg-wr-bg2 border border-wr-border-s rounded overflow-hidden shadow-[0_6px_28px_rgba(60,45,30,0.1)] select-none touch-none ${
                  isTop ? 'cursor-grab active:cursor-grabbing hover:shadow-[0_10px_36px_rgba(60,45,30,0.16)]' : ''
                } ${
                  isTop && flyDirection === 'right' ? 'animate-fly-right pointer-events-none' : ''
                } ${
                  isTop && flyDirection === 'left' ? 'animate-fly-left pointer-events-none' : ''
                } ${
                  !isTop ? depthClass : ''
                } ${
                  isTop && dragState.active ? 'transition-none' : 'transition-all duration-200'
                }`}
                style={{
                  zIndex,
                  transform: isTop && dragState.active 
                    ? `translateX(${dragState.curX}px) rotate(${dragState.curX * 0.07}deg)` 
                    : undefined
                }}
                onMouseDown={isTop ? handleMouseDown : undefined}
                onTouchStart={isTop ? handleTouchStart : undefined}
              >
                {/* Labels */}
                {isTop && (
                  <>
                    <div
                      className="absolute top-6 left-5 font-serif text-2xl font-light py-1 px-4 border-2 border-[#5a9e6f] text-[#5a9e6f] rounded-sm -rotate-12 z-20 pointer-events-none transition-opacity"
                      style={{ opacity: likeOpacity }}
                    >
                      Like
                    </div>
                    <div
                      className="absolute top-6 right-5 font-serif text-2xl font-light py-1 px-4 border-2 border-[#c05540] text-[#c05540] rounded-sm rotate-12 z-20 pointer-events-none transition-opacity"
                      style={{ opacity: passOpacity }}
                    >
                      Pass
                    </div>
                  </>
                )}

                {/* Image */}
                <div className="w-full h-[52%] relative overflow-hidden bg-wr-bg3">
                  {watch.sponsored && (
                    <div className="absolute top-3 left-3 text-[0.36rem] tracking-[0.28em] uppercase bg-wr-bg/90 text-wr-text-mid px-2 py-0.5 rounded-[1px] z-10 font-light">
                      Sponsored
                    </div>
                  )}
                  {isTop && <WatchImage brand={watch.brand} model={watch.model} />}
                </div>

                {/* Body */}
                <div className="p-4 md:p-5">
                  <div className="text-[0.38rem] tracking-[0.35em] uppercase text-wr-amber font-light mb-0.5">
                    {watch.seller}
                  </div>
                  <div className="text-[0.4rem] tracking-[0.45em] uppercase text-wr-text-dim font-light mb-1">
                    {watch.brand}
                  </div>
                  <div className="font-serif text-xl md:text-2xl font-light text-wr-text leading-tight mb-2.5">
                    {watch.model}
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="font-serif text-xl md:text-2xl font-normal text-wr-text">
                      {watch.listPrice}
                    </div>
                    <div className="text-[0.38rem] tracking-[0.28em] uppercase text-wr-text-dim font-light">
                      {watch.condition}
                    </div>
                  </div>
                  <button className="block w-full mt-3.5 bg-transparent border border-wr-border-s text-wr-text-mid font-sans text-[0.42rem] tracking-[0.38em] uppercase py-2.5 text-center cursor-pointer transition-colors rounded-sm font-light hover:border-wr-amber-dk hover:text-wr-amber">
                    View Listing →
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Swipe buttons */}
        {hasMore && (
          <div className="flex gap-4 mt-5 justify-center items-center">
            <button
              onClick={() => swipeCard('left')}
              title="Pass"
              className="w-14 h-14 rounded-full border border-wr-border-s bg-wr-bg2 flex items-center justify-center text-xl cursor-pointer transition-all shadow-[0_2px_10px_rgba(60,45,30,0.08)] hover:scale-110 hover:shadow-[0_5px_18px_rgba(60,45,30,0.14)] hover:bg-[#fdf0ec] hover:border-[#c05540]"
            >
              ✕
            </button>
            <button
              onClick={() => swipeCard('right')}
              title="Like"
              className="w-16 h-16 rounded-full border border-wr-border-s bg-wr-bg2 flex items-center justify-center text-2xl cursor-pointer transition-all shadow-[0_2px_10px_rgba(60,45,30,0.08)] hover:scale-110 hover:shadow-[0_5px_18px_rgba(60,45,30,0.14)] hover:bg-[#edf6f0] hover:border-[#5a9e6f]"
            >
              ♥
            </button>
            <button
              onClick={saveCard}
              title="Save"
              className="w-14 h-14 rounded-full border border-wr-border-s bg-wr-bg2 flex items-center justify-center text-xl cursor-pointer transition-all shadow-[0_2px_10px_rgba(60,45,30,0.08)] hover:scale-110 hover:shadow-[0_5px_18px_rgba(60,45,30,0.14)] hover:bg-[#edf0f8] hover:border-[#5a70a0]"
            >
              ★
            </button>
          </div>
        )}

        {/* Progress */}
        {hasMore && (
          <div className="text-[0.4rem] tracking-[0.4em] uppercase text-wr-text-dim font-light mt-3.5 text-center">
            {deckIdx + 1} of {deck.length}
          </div>
        )}
      </div>
    </section>
  )
}
