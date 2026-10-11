import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import spinSoundDefinitions from '../config/spinSounds'
import resultSoundDefinitions from '../config/resultSounds'
import { Sound } from '../types/index'

const InitialSpinSound = spinSoundDefinitions.filter((sound) => sound.id === '1')
const InitialResultSound = resultSoundDefinitions.filter((sound) => sound.id === '1')

interface SoundStore {
  defaultSpinSound: Sound 
  setDefaultSpinSound: (sound: Sound) => void
  getDefaultSpinSound: () => Sound
  defaultResultSound: Sound 
  setDefaultResultSound: (sound: Sound) => void
  getDefaultResultSound: () => Sound
}

export const useSoundStore = create<SoundStore>()(
  
  persist(
    (set,get) => ({
      defaultSpinSound: InitialSpinSound[0],
      setDefaultSpinSound: (sound) => {
        set({ defaultSpinSound: sound })
        //console.log('setting setDefaultSpinSound to ' + sound.description)
      },
      getDefaultSpinSound: () => {
        const state = get()
        //console.log('returning defaultSpinSound ' + state.defaultSpinSound.description)
        return state.defaultSpinSound
      },
      defaultResultSound: InitialResultSound[0],
      setDefaultResultSound: (sound) => {
        set({ defaultResultSound: sound })
        //console.log('setting defaultResultSound to ' + sound.description)
      },
      getDefaultResultSound: () => {
        const state = get()
        //console.log('returning defaultResultSound ' + state.defaultResultSound.description)
        return state.defaultResultSound
      }
    }),
    {
      name: 'sound-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
)