'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { generateFallbackSVG } from '@/hooks/use-watch-image'

interface WatchImageProps {
  brand: string
  model: string
  className?: string
}

const imgCache: Record<string, string> = {}

// Convert brand + model to a filename slug
// e.g., "Rolex" + "Submariner Date 126610LN" => "rolex-submariner-date-126610ln"
function toImageSlug(brand: string, model: string): string {
  return `${brand}-${model}`
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function WatchImage({ brand, model, className = '' }: WatchImageProps) {
  const query = `${brand} ${model}`
  const localImagePath = `/watches/${toImageSlug(brand, model)}.jpg`
  const [imageUrl, setImageUrl] = useState<string | null>(imgCache[query] || null)
  const [loading, setLoading] = useState(!imgCache[query])
  const [showFallback, setShowFallback] = useState(false)
  const [fallbackSvg, setFallbackSvg] = useState('')
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (imgCache[query]) {
      setImageUrl(imgCache[query])
      setLoading(false)
      return
    }

    setLoading(true)
    setShowFallback(false)

    // First, try local image
    const checkLocalImage = () => {
      return new Promise<string | null>((resolve) => {
        const img = new Image()
        img.onload = () => resolve(localImagePath)
        img.onerror = () => resolve(null)
        img.src = localImagePath
      })
    }

    const fetchImage = async () => {
      // Try local image first
      const localUrl = await checkLocalImage()
      if (localUrl) {
        imgCache[query] = localUrl
        setImageUrl(localUrl)
        setLoading(false)
        return
      }

      // Fall back to API
      try {
        const res = await fetch(`/api/watch-image?q=${encodeURIComponent(query + ' watch')}`)
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        
        if (data.url) {
          imgCache[query] = data.url
          setImageUrl(data.url)
        } else {
          setShowFallback(true)
          setFallbackSvg(generateFallbackSVG())
        }
      } catch {
        setShowFallback(true)
        setFallbackSvg(generateFallbackSVG())
      } finally {
        setLoading(false)
      }
    }

    // Timeout fallback after 8 seconds
    timeoutRef.current = setTimeout(() => {
      if (loading) {
        setShowFallback(true)
        setFallbackSvg(generateFallbackSVG())
        setLoading(false)
      }
    }, 8000)

    fetchImage()

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [query, localImagePath])

  const handleImageLoad = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setLoading(false)
  }, [])

  const handleImageError = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setShowFallback(true)
    setFallbackSvg(generateFallbackSVG())
    setLoading(false)
  }, [])

  return (
    <div className={`relative w-full h-full overflow-hidden rounded-sm ${className}`}>
      {/* Skeleton loader */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-wr-bg2 via-wr-surface2 to-wr-bg2 bg-[length:200%_100%] animate-shimmer transition-opacity duration-300 ${
          loading ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Actual image */}
      {imageUrl && !showFallback && (
        <img
          src={imageUrl}
          alt={`${brand} ${model}`}
          crossOrigin="anonymous"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            loading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}

      {/* Fallback SVG */}
      {showFallback && fallbackSvg && (
        <div
          className="absolute inset-0 w-full h-full p-[10%] transition-opacity duration-400 opacity-100"
          dangerouslySetInnerHTML={{ __html: fallbackSvg }}
        />
      )}
    </div>
  )
}
