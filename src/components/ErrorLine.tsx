import { useCallback, useEffect, useState } from 'react'
import { RotateCw } from 'lucide-react'

const ERRORS = [
  'ERROR 404: Code Not Found',
  'SyntaxError: Unexpected token',
  'TypeError: Cannot read properties of undefined',
  'ReferenceError: variable is not defined',
  'Database Connection Failed',
  '500: Internal Server Error',
  'Authentication Failed',
  'Access Denied: Permission Required',
  'NullPointerException',
  'Build Failed: Compilation Error',
  'API Request Failed',
  'Connection Timeout',
  'Module Not Found',
  'Invalid JSON Response',
  'Failed to Fetch Data',
  'Port Already in Use',
  'Git Push Rejected',
  'Dependency Installation Failed',
  'Unhandled Promise Rejection',
  'Production Deployment Failed',
] as const

const ROTATE_MS = 40_000

export function ErrorLine() {
  const [index, setIndex] = useState(0)
  const [timerKey, setTimerKey] = useState(0)

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % ERRORS.length)
    setTimerKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % ERRORS.length)
    }, ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [timerKey])

  return (
    <div className="flex items-center justify-center gap-2 px-2">
      <p
        key={index}
        className="animate-[fade-in_0.45s_ease] text-center text-base font-medium tracking-wide text-white/95 sm:text-[20px]"
      >
        {ERRORS[index]}
      </p>
      <button
        type="button"
        onClick={next}
        className="shrink-0 rounded-full p-1 text-white/70 transition hover:text-white active:scale-95"
        aria-label="Next error message"
        title="Next error"
      >
        <RotateCw className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
    </div>
  )
}
