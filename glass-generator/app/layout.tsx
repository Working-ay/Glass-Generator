import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Load the font
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GlassUI Generator',
  description: 'Professional CSS Glassmorphism Generator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* Apply the font and background globally */}
      <body className={`${inter.className} bg-zinc-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}