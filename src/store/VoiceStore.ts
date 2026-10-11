import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Speech from 'expo-speech'

interface VoiceStore {
  defaultVoice: Speech.Voice | null
  setDefaultVoice: (voice:Speech.Voice) => void
  getDefaultVoice: () => Speech.Voice | null
}

export const useVoiceStore = create<VoiceStore>()(
  persist(
    (set,get) => ({
      defaultVoice: null,
      setDefaultVoice: (voice) => set({ defaultVoice: voice }),
      getDefaultVoice: () => {
        const state = get()
        return state.defaultVoice
      }

    }),
    {
      name: 'voice-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
)