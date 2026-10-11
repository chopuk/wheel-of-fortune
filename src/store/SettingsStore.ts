import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

export interface SettingsState {

  // Toggle settings
  playSpinSound: boolean
  playResultSound: boolean
  speakResult: boolean
  showResultPopupBox: boolean
  showConfettiEffects: boolean
  useHaptics: boolean
  
  // Wheel spin duration in seconds
  spinDuration: number

  // Number of spins
  numberOfSpins: number
  
  // Wheel lettering
  wheelLetteringFontSize: number
  wheelLetteringOrientation: 'horizontal' | 'vertical'
  
  // Actions
  toggleSetting: (setting: keyof Omit<SettingsState, 
    'spinDuration' | 'numberOfSpins' | 'wheelLetteringFontSize' | 'wheelLetteringOrientation' 
      |  'toggleSetting' |'setSpinDuration' | 'setNumberOfSpins' | 'setFontSize' | 'setLetteringOrientation' 
      | 'resetToDefaults' | 'getSpinDuration' | 'getNumberOfSpins' | 'getShowSplashScreen' | 'getPlaySpinSound' | 'getPlayResultSound'>) => void
  setSpinDuration: (seconds: number) => void
  setNumberOfSpins: (spins: number) => void
  setFontSize: (size: number) => void
  setLetteringOrientation: (orientation: 'horizontal' | 'vertical') => void
  togglePlayResultSound: () => void
  toggleSpeakResult: () => void
  getSpinDuration: () => number
  getNumberOfSpins: () => number
  getPlaySpinSound: () => boolean
  getPlayResultSound: () => boolean
  getShowResultPopupBox: () => boolean
  getSpeakResult: () => boolean
  resetToDefaults: () => void
}

const DEFAULT_SPIN_DURATION = 6
const DEFAULT_NUMBER_OF_SPINS = 4
const DEFAULT_FONT_SIZE = 16
const MIN_SPIN_DURATION = 1
const MAX_SPIN_DURATION = 10
const MIN_SPIN_NUMBER= 1
const MAX_SPIN_NUMBER = 10
const MIN_FONT_SIZE = 8
const MAX_FONT_SIZE = 32

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      // Initial state
      showSplashScreen: true,
      playSpinSound: true,
      playResultSound: true,
      showResultPopupBox: false,
      speakResult: false,
      showConfettiEffects: false,
      useHaptics: true,
      spinDuration: DEFAULT_SPIN_DURATION,
      numberOfSpins: DEFAULT_NUMBER_OF_SPINS,
      wheelLetteringFontSize: DEFAULT_FONT_SIZE,
      wheelLetteringOrientation: 'horizontal',
      
      // Actions
      toggleSetting: (setting) => 
        set((state) => ({ 
          [setting]: !state[setting] 
        })),

      togglePlayResultSound: () => 
        set((state) => ({ 
          playResultSound: !state.playResultSound 
        })),

      toggleSpeakResult: () => 
        set((state) => ({ 
          speakResult: !state.speakResult 
        })),

      setSpinDuration: (seconds) => 
        set({ 
          spinDuration: Math.max(MIN_SPIN_DURATION, Math.min(MAX_SPIN_DURATION, seconds)) 
        }),

      setNumberOfSpins: (spins) => 
        set({ 
          numberOfSpins: Math.max(MIN_SPIN_NUMBER, Math.min(MAX_SPIN_NUMBER, spins)) 
        }),
      
      setFontSize: (size) => 
        set({ 
          wheelLetteringFontSize: Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, size)) 
        }),

      setLetteringOrientation: (orientation) => 
        set({ 
          wheelLetteringOrientation: orientation 
        }),

      getSpinDuration: () => {
        const state = get()
        return state.spinDuration
      },

      getNumberOfSpins: () => {
        const state = get()
        return state.numberOfSpins
      },

      getShowResultPopupBox: () => {
        const state = get()
        return state.showResultPopupBox
      },

      getPlaySpinSound: () => {
        const state = get()
        return state.playSpinSound
      },

      getPlayResultSound: () => {
        const state = get()
        return state.playResultSound
      },

      getSpeakResult: () => {
        const state = get()
        return state.speakResult
      },
      
      resetToDefaults: () =>
        set({
          playSpinSound: true,
          playResultSound: true,
          speakResult: false,
          showResultPopupBox: false,
          showConfettiEffects: false,
          useHaptics: true,
          spinDuration: DEFAULT_SPIN_DURATION,
          numberOfSpins: DEFAULT_NUMBER_OF_SPINS,
          wheelLetteringFontSize: DEFAULT_FONT_SIZE,
        })
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
)