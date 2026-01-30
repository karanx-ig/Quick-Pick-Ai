'use client'

import { SparklesIcon, CpuChipIcon, ChartBarIcon } from '@heroicons/react/24/outline'

interface LoadingScreenProps {
  message?: string
}

export default function LoadingScreen({ message = "Analyzing Your Preferences" }: LoadingScreenProps) {
  const steps = [
    { icon: CpuChipIcon, text: "Processing your requirements", delay: "0s" },
    { icon: ChartBarIcon, text: "Analyzing thousands of products", delay: "1s" },
    { icon: SparklesIcon, text: "Generating AI recommendations", delay: "2s" }
  ]

  return (
    <div className="min-h-screen bg-monitor-surface flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        {/* Main loading animation */}
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-monitor-accent rounded-full animate-pulse-soft shadow-monitor-glow"></div>
            <div className="absolute inset-2 bg-monitor-card rounded-full flex items-center justify-center border border-monitor-border">
              <SparklesIcon className="w-10 h-10 text-primary-400 animate-bounce-gentle" />
            </div>
          </div>
          
          {/* Orbiting dots */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 border-2 border-primary-500/30 rounded-full animate-spin">
              <div className="w-3 h-3 bg-primary-500 rounded-full absolute -top-1.5 left-1/2 transform -translate-x-1/2 shadow-monitor-glow"></div>
              <div className="w-2 h-2 bg-monitor-accent rounded-full absolute top-1/2 -right-1 transform -translate-y-1/2"></div>
              <div className="w-2.5 h-2.5 bg-monitor-success rounded-full absolute -bottom-1.5 left-1/2 transform -translate-x-1/2"></div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-monitor-text mb-4">
          {message}
        </h2>
        <p className="text-monitor-muted mb-8">
          Our AI is working hard to find the perfect products for you
        </p>

        {/* Progress steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="flex items-center space-x-3 animate-fade-in"
              style={{ animationDelay: step.delay }}
            >
              <div className="w-8 h-8 bg-primary-600/20 border border-primary-500/30 rounded-lg flex items-center justify-center">
                <step.icon className="w-5 h-5 text-primary-400" />
              </div>
              <span className="text-sm text-monitor-muted">{step.text}</span>
              <div className="flex-1 flex justify-end">
                <div className="loading-dots text-primary-400"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-8">
          <div className="w-full bg-monitor-border rounded-full h-2">
            <div className="bg-gradient-to-r from-primary-600 to-monitor-accent h-2 rounded-full animate-pulse shadow-monitor-glow" style={{ width: '75%' }}></div>
          </div>
          <p className="text-xs text-monitor-muted mt-2">This usually takes 2-3 seconds</p>
        </div>
      </div>
    </div>
  )
}