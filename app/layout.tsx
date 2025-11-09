import type { Metadata } from 'next'
import { Special_Elite, Courier_Prime } from 'next/font/google'
import './globals.css'

const specialElite = Special_Elite({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-special-elite'
})

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-courier-prime'
})

export const metadata: Metadata = {
  title: 'The Raven - A Deep Analysis',
  description: 'An emotionally intelligent exploration of Edgar Allan Poe\'s masterpiece',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${specialElite.variable} ${courierPrime.variable}`}>
        {children}
      </body>
    </html>
  )
}
