'use client'

import { Component, ReactNode } from 'react'
import { ExclamationTriangleIcon, ArrowPathIcon } from '@heroicons/react/24/outline'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-monitor-bg flex items-center justify-center px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-20 h-20 bg-monitor-error/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-monitor-error/30">
              <ExclamationTriangleIcon className="h-10 w-10 text-monitor-error" />
            </div>
            
            <h1 className="text-2xl font-bold text-monitor-text mb-4">
              Oops! Something went wrong
            </h1>
            
            <p className="text-monitor-muted mb-6 leading-relaxed">
              We encountered an unexpected error. Don't worry, our AI is still working hard to help you find the best products.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-primary-600 text-white py-3 px-6 rounded-xl hover:bg-primary-700 transition-colors font-semibold shadow-monitor-glow flex items-center justify-center space-x-2"
              >
                <ArrowPathIcon className="h-5 w-5" />
                <span>Reload Page</span>
              </button>
              
              <button
                onClick={() => window.location.href = '/'}
                className="w-full border border-monitor-border text-monitor-text py-3 px-6 rounded-xl hover:bg-monitor-card transition-colors font-medium"
              >
                Go to Homepage
              </button>
            </div>
            
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-monitor-muted text-sm mb-2">
                  Error Details (Development)
                </summary>
                <pre className="bg-monitor-card border border-monitor-border rounded-lg p-4 text-xs text-monitor-error overflow-auto">
                  {this.state.error.stack}
                </pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}