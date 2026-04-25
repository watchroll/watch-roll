import { NextResponse } from 'next/server'

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyBJ04KTu6rDx5EprUNF7fIIwOR0yulqYCQ'
const GOOGLE_CX = process.env.GOOGLE_CX || '25df7bf179d114124'

const imageCache = new Map<string, string>()

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query) {
    return NextResponse.json({ error: 'Query required' }, { status: 400 })
  }

  // Check cache first
  if (imageCache.has(query)) {
    return NextResponse.json({ url: imageCache.get(query) })
  }

  try {
    const url = `https://www.googleapis.com/customsearch/v1?key=${GOOGLE_API_KEY}&cx=${GOOGLE_CX}&searchType=image&q=${encodeURIComponent(query)}&num=3&imgType=photo&safe=active`
    
    const res = await fetch(url, {
      next: { revalidate: 86400 } // Cache for 24 hours
    })

    if (!res.ok) {
      console.error('Google API error:', res.status)
      return NextResponse.json({ url: null })
    }

    const data = await res.json()
    const imageUrl = data.items?.[0]?.link || null

    if (imageUrl) {
      imageCache.set(query, imageUrl)
    }

    return NextResponse.json({ url: imageUrl })
  } catch (error) {
    console.error('Image fetch error:', error)
    return NextResponse.json({ url: null })
  }
}
