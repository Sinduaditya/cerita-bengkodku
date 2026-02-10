import Link from 'next/link'
import DotGrid from '@/components/DotGrid'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <DotGrid />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        
        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white">
          Cerita Bengkod Ku
        </h1>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <Link
            href="/input"
            className="group px-8 py-4 bg-primary-600 text-white font-bold rounded-xl text-lg transition-all hover:bg-primary-500 shadow-xl shadow-primary-600/30 hover:shadow-2xl hover:shadow-primary-600/50 hover:scale-105"
          >
            <span className="flex items-center gap-2">
              Isi Menfes
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>
          
          <Link
            href="/gallery"
            className="px-8 py-4 border-2 border-dark-600 text-white font-bold rounded-xl text-lg transition-all hover:border-primary-600 hover:bg-dark-900"
          >
            Lihat Gallery
          </Link>
        </div>

      </div>
    </div>
  )
}