'use client'

import { useEffect, useState } from 'react'

interface ToastState {
  word: string
  sub: string
  visible: boolean
}

let toastQueue: Array<{ word: string; sub: string }> = []
let listeners: Array<(toast: ToastState) => void> = []

export function showToast(word: string, sub: string) {
  toastQueue.push({ word, sub })
  const toast = toastQueue[0]
  listeners.forEach(l => l({ ...toast, visible: true }))

  setTimeout(() => {
    listeners.forEach(l => l({ word: toast.word, sub: toast.sub, visible: false }))
    toastQueue.shift()
  }, 1800)
}

export function WatchToast() {
  const [toast, setToast] = useState<ToastState>({ word: '', sub: '', visible: false })

  useEffect(() => {
    listeners.push(setToast)
    return () => {
      listeners = listeners.filter(l => l !== setToast)
    }
  }, [])

  return (
    <div
      className={`fixed top-1/2 left-1/2 z-[300] rounded-sm border border-wr-text/30 bg-wr-text px-10 py-4 text-center shadow-[0_20px_60px_rgba(0,0,0,0.18)] transition-all duration-200 ${
        toast.visible
          ? 'opacity-100 scale-100 -translate-x-1/2 -translate-y-1/2'
          : 'opacity-0 scale-90 -translate-x-1/2 -translate-y-1/2 pointer-events-none'
      }`}
    >
      <div className="font-serif text-2xl font-light tracking-wide text-wr-amber-lt">
        {toast.word}
      </div>
      <div className="text-[0.38rem] tracking-[0.5em] uppercase mt-1 font-light text-wr-bg/60">
        {toast.sub}
      </div>
    </div>
  )
}
