'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface PasswordGateProps {
  onSuccess: () => void
  children: React.ReactNode
}

export default function PasswordGate({ onSuccess, children }: PasswordGateProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const authorized = sessionStorage.getItem('bengkod_authorized')
      if (authorized === 'true') {
        setIsAuthorized(true)
        onSuccess()
      }
    }
  }, [onSuccess])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const correctPassword = 'bengkelkoding'
    
    if (password === correctPassword) {
      setError('')
      setIsAuthorized(true)
      sessionStorage.setItem('bengkod_authorized', 'true')
      onSuccess()
    } else {
      setError('Password salah! Coba lagi.')
      setPassword('')
    }
  }

  if (isAuthorized) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-dark-900 rounded-2xl border border-dark-700 p-8 shadow-2xl">
          {/* Icon */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-600/50">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Gallery Terkunci
            </h2>
            <p className="text-gray-400">
              Masukkan password untuk melihat menfes komunitas
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full px-4 py-3.5 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                autoFocus
              />
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm mt-3 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 text-white font-bold py-3.5 rounded-xl hover:bg-primary-500 transition-colors shadow-lg shadow-primary-600/50"
            >
              Buka Gallery
            </button>
          </form>

        </div>
      </motion.div>
    </div>
  )
}