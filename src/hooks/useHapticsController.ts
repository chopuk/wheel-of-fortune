import { useRef, useEffect, useCallback } from 'react'
import * as Haptics from 'expo-haptics'

export const useHapticController = () => {
  // Use ReturnType to automatically detect if it's a number or object
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const stopHaptics = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const startHaptics = useCallback((interval: number) => {
    stopHaptics()

    intervalRef.current = setInterval(() => {
      Haptics.selectionAsync()
    }, interval)

    timeoutRef.current = setTimeout(() => {
      stopHaptics()
    }, 10000)
  }, [stopHaptics])

  useEffect(() => {
    return () => stopHaptics()
  }, [stopHaptics])

  return { startHaptics, stopHaptics }
}