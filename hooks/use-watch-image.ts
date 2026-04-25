'use client'

import { useState, useEffect, useCallback } from 'react'

const imgCache: Record<string, string> = {}

export function useWatchImage(query: string) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)
    setImageUrl(null)

    const fetchImage = async () => {
      if (imgCache[query]) {
        if (!cancelled) {
          setImageUrl(imgCache[query])
          setLoading(false)
        }
        return
      }

      try {
        const res = await fetch(`/api/watch-image?q=${encodeURIComponent(query + ' watch')}`)
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        
        if (data.url) {
          imgCache[query] = data.url
          if (!cancelled) {
            setImageUrl(data.url)
            setLoading(false)
          }
        } else {
          if (!cancelled) {
            setError(true)
            setLoading(false)
          }
        }
      } catch {
        if (!cancelled) {
          setError(true)
          setLoading(false)
        }
      }
    }

    fetchImage()

    return () => {
      cancelled = true
    }
  }, [query])

  return { imageUrl, loading, error }
}

// SVG fallback watch generator
const DIALS = ["#0d1117", "#1a0a0a", "#0a1a0f", "#10101a", "#1a1508", "#0f1825", "#f5f0e5", "#e8e2d8"]
const CASES = ["#dcdcdc", "#d09070", "#c9a040", "#cacad4", "#8a8a96", "#b8b8c4"]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function rand(a: number, b: number): number {
  return Math.floor(Math.random() * (b - a + 1)) + a
}

function toRad(d: number): number {
  return (d * Math.PI) / 180
}

export function generateFallbackSVG(): string {
  const dial = pick(DIALS)
  const cc = pick(CASES)
  const light = ["#f5f0e5", "#e8e2d8"].includes(dial)
  const mk = light ? "#555" : "#999"
  const hc = light ? "#222" : "#ddd"
  const cx = 110
  const cy = 138
  const r = 88

  let m = ''
  for (let i = 0; i < 60; i++) {
    const a = toRad(i * 6 - 90)
    const maj = i % 5 === 0
    const r1 = r - 6
    const r2 = maj ? r - 18 : r - 11
    m += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy + r1 * Math.sin(a)).toFixed(1)}" x2="${(cx + r2 * Math.cos(a)).toFixed(1)}" y2="${(cy + r2 * Math.sin(a)).toFixed(1)}" stroke="${mk}" stroke-width="${maj ? 2 : 0.7}" stroke-linecap="round" opacity="${maj ? 1 : 0.4}"/>`
  }

  const hA = rand(0, 359) - 90
  const mA = rand(0, 359) - 90
  const sA = rand(0, 359) - 90
  const u = Math.random().toString(36).slice(2, 6)

  return `<svg viewBox="0 0 220 270" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="c${u}" cx="38%" cy="32%" r="72%">
        <stop offset="0%" stop-color="${cc}"/>
        <stop offset="100%" stop-color="#050505"/>
      </radialGradient>
    </defs>
    <ellipse cx="112" cy="144" rx="100" ry="100" fill="rgba(0,0,0,.3)"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="url(#c${u})"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${dial}"/>
    ${m}
    <line x1="${cx}" y1="${cy}" x2="${(cx + 50 * Math.cos(toRad(hA))).toFixed(1)}" y2="${(cy + 50 * Math.sin(toRad(hA))).toFixed(1)}" stroke="${hc}" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${(cx + 70 * Math.cos(toRad(mA))).toFixed(1)}" y2="${(cy + 70 * Math.sin(toRad(mA))).toFixed(1)}" stroke="${hc}" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${(cx + 74 * Math.cos(toRad(sA))).toFixed(1)}" y2="${(cy + 74 * Math.sin(toRad(sA))).toFixed(1)}" stroke="${pick(['#a06828', '#aaa'])}" stroke-width="1.1" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="4.5" fill="${hc}"/>
    <rect x="${cx + r + 8}" y="${cy - 6}" width="14" height="12" rx="3" fill="url(#c${u})"/>
  </svg>`
}

export function useFallbackSVG() {
  const [svg, setSvg] = useState<string>('')

  useEffect(() => {
    setSvg(generateFallbackSVG())
  }, [])

  return svg
}
