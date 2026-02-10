import type { Metadata } from 'next'
import { JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import Navbar from '@/components/NavBar'

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Menfes Bengkel Koding',
  description: 'Cerita, pesan, dan perubahan sebelum & sesudah masuk Bengkod',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${jetbrainsMono.variable} ${inter.variable}`}>
      <body className="font-sans bg-dark-950 text-white antialiased">
        {/* Navigation */}
       <Navbar/>
        
        <main>{children}</main>
      </body>
    </html>
  )
}