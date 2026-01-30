'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  EyeIcon, 
  EyeSlashIcon, 
  EnvelopeIcon, 
  LockClosedIcon,
  SparklesIcon,
  ArrowRightIcon,
  UserIcon
} from '@heroicons/react/24/outline'
import Header from '../components/Header'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      // Redirect to home page after successful login
      router.push('/')
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const socialLogins = [
    { name: 'Google', icon: '🔍', color: 'from-red-500 to-orange-500' },
    { name: 'Facebook', icon: '📘', color: 'from-blue-600 to-blue-700' },
    { name: 'Apple', icon: '🍎', color: 'from-gray-800 to-black' }
  ]

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-monitor-accent/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-monitor-success/5 rounded-full blur-2xl animate-float"></div>
      </div>

      <div className="relative pt-20 pb-16 min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-monitor-card/50 backdrop-blur-sm rounded-full text-primary-400 text-sm font-medium mb-6 border border-monitor-border">
              <UserIcon className="h-5 w-5 mr-2" />
              Welcome Back
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
              Sign In to Your Account
            </h1>
            <p className="text-monitor-muted">
              Continue your smart shopping journey with AI-powered recommendations
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-monitor-card/50 backdrop-blur-lg border border-monitor-border rounded-3xl p-8 shadow-monitor-card animate-slide-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-monitor-text mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <EnvelopeIcon className="h-5 w-5 text-monitor-muted" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-4 bg-monitor-bg border-2 rounded-xl text-monitor-text placeholder-monitor-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                      errors.email ? 'border-monitor-error' : 'border-monitor-border hover:border-primary-500/50'
                    }`}
                    placeholder="Enter your email address"
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-monitor-error">{errors.email}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-monitor-text mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <LockClosedIcon className="h-5 w-5 text-monitor-muted" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-12 py-4 bg-monitor-bg border-2 rounded-xl text-monitor-text placeholder-monitor-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                      errors.password ? 'border-monitor-error' : 'border-monitor-border hover:border-primary-500/50'
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-monitor-muted hover:text-primary-400 transition-colors"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-monitor-error">{errors.password}</p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary-600 bg-monitor-bg border-monitor-border rounded focus:ring-primary-500 focus:ring-2"
                  />
                  <span className="ml-2 text-sm text-monitor-muted">Remember me</span>
                </label>
                <Link
                  href="#"
                  className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary-600 to-monitor-accent text-white font-semibold py-4 rounded-xl hover:from-primary-700 hover:to-primary-500 transition-all duration-200 shadow-monitor-glow hover:shadow-monitor-glow hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRightIcon className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center">
              <div className="flex-1 border-t border-monitor-border"></div>
              <span className="px-4 text-sm text-monitor-muted bg-monitor-card">Or continue with</span>
              <div className="flex-1 border-t border-monitor-border"></div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-3 gap-3">
              {socialLogins.map((social) => (
                <button
                  key={social.name}
                  className={`flex items-center justify-center py-3 px-4 bg-gradient-to-r ${social.color} text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-monitor-card`}
                >
                  <span className="text-lg">{social.icon}</span>
                </button>
              ))}
            </div>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-monitor-muted">
                Don't have an account?{' '}
                <Link
                  href="/register"
                  className="text-primary-400 hover:text-primary-300 font-semibold transition-colors"
                >
                  Sign up for free
                </Link>
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
            {[
              { icon: '🤖', title: 'AI Recommendations', desc: 'Personalized suggestions' },
              { icon: '🇮🇳', title: 'Indian Pricing', desc: 'Local market focus' },
              { icon: '🔒', title: 'Secure & Private', desc: 'Your data protected' }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-monitor-card/30 backdrop-blur-sm border border-monitor-border rounded-xl p-4 text-center hover:bg-monitor-card/50 transition-all duration-200"
              >
                <div className="text-2xl mb-2">{feature.icon}</div>
                <h3 className="font-semibold text-monitor-text text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-monitor-muted">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}