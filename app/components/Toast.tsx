'use client'

import { useState, useEffect } from 'react'
import { XMarkIcon, CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/solid'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

interface ToastProps {
  toast: Toast
  onRemove: (id: string) => void
}

function ToastComponent({ toast, onRemove }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id)
    }, toast.duration || 5000)

    return () => clearTimeout(timer)
  }, [toast.id, toast.duration, onRemove])

  const getToastStyles = (type: ToastType) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-monitor-success/20 border-monitor-success/30',
          icon: CheckCircleIcon,
          iconColor: 'text-monitor-success'
        }
      case 'error':
        return {
          bg: 'bg-monitor-error/20 border-monitor-error/30',
          icon: ExclamationTriangleIcon,
          iconColor: 'text-monitor-error'
        }
      case 'warning':
        return {
          bg: 'bg-monitor-warning/20 border-monitor-warning/30',
          icon: ExclamationTriangleIcon,
          iconColor: 'text-monitor-warning'
        }
      case 'info':
        return {
          bg: 'bg-primary-600/20 border-primary-500/30',
          icon: InformationCircleIcon,
          iconColor: 'text-primary-400'
        }
    }
  }

  const styles = getToastStyles(toast.type)
  const Icon = styles.icon

  return (
    <div className={`${styles.bg} border backdrop-blur-sm rounded-xl p-4 shadow-monitor-glow animate-slide-up max-w-sm w-full`}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-6 w-6 ${styles.iconColor} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-monitor-text">
            {toast.title}
          </h4>
          {toast.message && (
            <p className="text-sm text-monitor-muted mt-1">
              {toast.message}
            </p>
          )}
        </div>
        <button
          onClick={() => onRemove(toast.id)}
          className="text-monitor-muted hover:text-monitor-text transition-colors"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

interface ToastContainerProps {
  toasts: Toast[]
  onRemove: (id: string) => void
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <ToastComponent
          key={toast.id}
          toast={toast}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}

// Hook for managing toasts
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts(prev => [...prev, { ...toast, id }])
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const showSuccess = (title: string, message?: string) => {
    addToast({ type: 'success', title, message })
  }

  const showError = (title: string, message?: string) => {
    addToast({ type: 'error', title, message })
  }

  const showWarning = (title: string, message?: string) => {
    addToast({ type: 'warning', title, message })
  }

  const showInfo = (title: string, message?: string) => {
    addToast({ type: 'info', title, message })
  }

  return {
    toasts,
    addToast,
    removeToast,
    showSuccess,
    showError,
    showWarning,
    showInfo
  }
}