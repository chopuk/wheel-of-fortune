import { useState, useRef, useCallback, useEffect } from 'react'
import { WheelEntry } from '../types'
import { calculateSpinResult } from '../utils/wheelCalculations'
import { animateValue, easingFunctions } from '../utils/animations'

import { useSettingsStore } from '../../src/store/SettingsStore'
import { getRandomInt } from '../utils/randomInterger'

export const useWheelSpin = (entries: WheelEntry[], wheelId?: string) => {

  const { getSpinDuration, getNumberOfSpins }  = useSettingsStore()

  const fudgeRotation = (entries: number) => {

  let fudgedValue = 0
    switch (entries) {
      case 3:
        fudgedValue = 90
        break
      case 4:
        fudgedValue = 45
        break
      case 5:
        fudgedValue = 18
        break
      case 7:
        fudgedValue = 90
        break
      case 8:
        fudgedValue = 23
        break
      case 9:
        fudgedValue = 10
        break
      case 11:
        fudgedValue = 90
        break
      case 12:
        fudgedValue = 45
        break
      default:
        fudgedValue = 0
      }

      return fudgedValue
  }
    
  const fudgedValue = fudgeRotation(entries.length)
  const [rotation, setRotation] = useState(fudgedValue)
  const randomValue = getRandomInt(1,55)

  // Reset when wheelId changes
  useEffect(() => {
    if (wheelId) {
      const fudgedValue = fudgeRotation(entries.length)      
      setRotation(fudgedValue)
    }
  }, [wheelId, entries])

  //const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const rotationRef = useRef(0)
  const cleanupRef = useRef<(() => void) | null>(null)

  const stopSpin = useCallback(() => {
    if (cleanupRef.current) {
      cleanupRef.current()
      cleanupRef.current = null
    }
    setIsSpinning(false)
  }, [entries])

  const spin = useCallback((
    onComplete?: (winningIndex: number) => void,
    config = { duration: getSpinDuration()*1000, spins: getNumberOfSpins() }
  ) => {
    if (isSpinning || entries.length < 2) return

    setIsSpinning(true)
    
    const { targetRotation, winningIndex } = calculateSpinResult(
      entries,
      config.spins
    )

    const startRotation = rotationRef.current
    
    cleanupRef.current = animateValue(
      startRotation,
      startRotation + targetRotation,
    //startRotation + getRandowmNumber(1450,1650),
      config.duration,
      easingFunctions.easeOutCubic,
      (value) => {
        rotationRef.current = value
        setRotation(value + randomValue)
        //setRotation(value+fudgedValue)
      },
      () => {
        setIsSpinning(false)
        cleanupRef.current = null
        onComplete?.(winningIndex)
      }
    )
  
  return stopSpin
}, [entries, isSpinning, stopSpin])

  return {
    rotation,
    isSpinning,
    spin,
    stopSpin
  }
}