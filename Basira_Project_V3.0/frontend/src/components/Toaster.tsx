// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/components/Toaster.tsx

import { useEffect, useState } from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

export interface Toast {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

let toastQueue: Toast[] = []
let listeners: Array<(toasts: Toast[]) => void> = []

export const toast = {
  success: (message: string) => addToast('success', message),
  error: (message: string) => addToast('error', message),
  info: (message: string) => addToast('info', message),
}

function addToast(type: Toast['type'], message: string) {
  const id = Math.random().toString(36).substring(7)
  toastQueue = [...toastQueue, { id, type, message }]
  listeners.forEach(listener => listener(toastQueue))
  
  setTimeout(() => {
    toastQueue = toastQueue.filter(t => t.id !== id)
    listeners.forEach(listener => listener(toastQueue))
  }, 3000)
}

export const Toaster = () => {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    listeners.push(setToasts)
    return () => {
      listeners = listeners.filter(l => l !== setToasts)
    }
  }, [])

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info
  }

  const colors = {
    success: 'bg-success-50 text-success-600 border-success-200',
    error: 'bg-danger-50 text-danger-600 border-danger-200',
    info: 'bg-secondary-50 text-secondary-600 border-secondary-200'
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(toast => {
        const Icon = icons[toast.type]
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg animate-slide-in ${colors[toast.type]}`}
          >
            <Icon className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm font-medium flex-1">{toast.message}</p>
            <button
              onClick={() => {
                toastQueue = toastQueue.filter(t => t.id !== toast.id)
                listeners.forEach(l => l(toastQueue))
              }}
              className="flex-shrink-0 hover:opacity-70"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}