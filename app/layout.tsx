import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Barlow } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
  variable: '--font-barlow',
})

export const metadata: Metadata = {
  title: 'Dial — Watch Curator',
  description: 'Discover your watch taste through an elegant comparison experience. Build your watch profile and explore curated timepieces.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#f7f4ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${barlow.variable}`}>
      <body className="font-sans antialiased bg-wr-bg text-wr-text">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
