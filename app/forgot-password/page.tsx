'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '../components/Header'
import { ArrowLeftIcon, EnvelopeIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsEmailSent(true)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => handleNavigation('/login')}
            className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
          >
            <ArrowLeftIcon className="h-6 w-6 mr-1" />
            Back to Login
          </button>

          <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card">
            {!isEmailSent ? (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-monitor-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-monitor-glow">
                    <EnvelopeIcon className="h-8 w-8 text-white" />
                  </div>
                  <h1 className="text-2xl font-bold text-monitor-text mb-2">
                    Forgot Password?
                  </h1>
                  <p className="text-monitor-muted">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-monitor-text mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-monitor-surface border border-monitor-border rounded-xl text-monitor-text placeholder-monitor-muted focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !email}
                    className="w-full bg-primary-600 text-white py-3 px-4 rounded-xl hover:bg-primary-700 transition-colors font-semibold shadow-monitor-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <EnvelopeIcon className="h-5 w-5" />
                        <span>Send Reset Link</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-monitor-muted text-sm">
                    Remember your password?{' '}
                    <Link 
                      href="/login" 
                      className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-monitor-success to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-monitor-glow">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-monitor-text mb-2">
                  Check Your Email
                </h1>
                <p className="text-monitor-muted mb-6">
                  We've sent a password reset link to <strong className="text-monitor-text">{email}</strong>
                </p>
                <div className="space-y-4">
                  <button
                    onClick={() => handleNavigation('/login')}
                    className="w-full bg-primary-600 text-white py-3 px-4 rounded-xl hover:bg-primary-700 transition-colors font-semibold shadow-monitor-glow"
                  >
                    Back to Login
                  </button>
                  <button
                    onClick={() => setIsEmailSent(false)}
                    className="w-full bg-monitor-surface border border-monitor-border text-monitor-text py-3 px-4 rounded-xl hover:bg-monitor-card transition-colors font-medium"
                  >
                    Resend Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}