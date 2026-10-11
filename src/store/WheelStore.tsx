import React, { createContext, useContext } from 'react'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { WheelSet, WheelEntry } from '../types'
import { generateRandomColor } from '../utils/colors'

interface WheelStore {
  wheels: WheelSet[]
  selectedWheelId: string | null
  lastUsedWheelId: string | null
  
  // Wheel management
  addWheel: (name: string, description?: string) => string
  updateWheel: (id: string, updates: Partial<WheelSet>) => void
  deleteWheel: (id: string) => void
  duplicateWheel: (id: string, newName?: string) => string
  selectWheel: (id: string) => void
  getSelectedWheel: () => WheelSet | null
  
  // Entry management (works on selected wheel)
  addEntry: (label: string) => void
  removeEntry: (entryId: string) => void
  updateEntry: (entryId: string, label: string) => void
  updateEntryColor: (entryId: string, color: string) => void
  randomizeColors: () => void
  clearEntries: () => void
  
  // Import/Export
  importWheel: (wheel: WheelSet) => string
  exportWheel: (id: string) => WheelSet | null
  
  // Default wheels
  createDefaultWheels: () => void

}

const DEFAULT_WHEELS: WheelSet[] = [
  {
    id: '1',
    name: 'Restaurants',
    description: 'Where to eat tonight?',
    entries: [
      { id: '1-1', label: 'Italian', color: generateRandomColor(0) },
      { id: '1-2', label: 'Mexican', color: generateRandomColor(1) },
      { id: '1-3', label: 'Chinese', color: generateRandomColor(2) },
      { id: '1-4', label: 'Indian', color: generateRandomColor(3) },
      { id: '1-5', label: 'Thai', color: generateRandomColor(4) },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true
  },
  {
    id: '2',
    name: 'TV Shows',
    description: 'What to watch tonight?',
    entries: [
      { id: '2-1', label: 'Question Time', color: generateRandomColor(0) },
      { id: '2-2', label: 'Star Trek', color: generateRandomColor(1) },
      { id: '2-3', label: 'Dallas', color: generateRandomColor(2) },
      { id: '2-4', label: 'Traitors', color: generateRandomColor(3) },
      { id: '2-5', label: 'Love Island', color: generateRandomColor(4) },
      { id: '2-6', label: 'The Chase', color: generateRandomColor(5) }
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true
  },
  {
    id: '3',
    name: 'Weekend Activities',
    description: 'What to do this weekend?',
    entries: [
      { id: '3-1', label: 'Hiking', color: generateRandomColor(0) },
      { id: '3-2', label: 'Car Boot', color: generateRandomColor(1) },
      { id: '3-3', label: 'Shopping', color: generateRandomColor(2) },
      { id: '3-4', label: 'Biking', color: generateRandomColor(3) },
      { id: '3-5', label: 'Reading', color: generateRandomColor(4) },
      { id: '3-6', label: 'Just Relax', color: generateRandomColor(5) }
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true
  },
  {
    id: '4',
    name: 'Yes Or No',
    description: 'The Wheel has decided...',
    entries: [
      { id: '4-1', label: 'Yes', color: generateRandomColor(0) },
      { id: '4-2', label: 'No', color: generateRandomColor(1) },
      { id: '4-3', label: 'Yes', color: generateRandomColor(2) },
      { id: '4-4', label: 'No', color: generateRandomColor(3) },
      { id: '4-5', label: 'Yes', color: generateRandomColor(4) },
      { id: '4-6', label: 'No', color: generateRandomColor(5) },
      { id: '4-7', label: 'Yes', color: generateRandomColor(6) },
      { id: '4-8', label: 'No', color: generateRandomColor(7) }
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
    isDefault: true
  }
]


const useWheelStore = create<WheelStore>()(
  persist(
    (set, get) => ({
      wheels: DEFAULT_WHEELS,
      selectedWheelId: '1', // Default to first wheel
      lastUsedWheelId: '1',
      fontSize: 12, // Default font size
      
      // Create default wheels if none exist
      createDefaultWheels: () => {
        set({ wheels: DEFAULT_WHEELS, selectedWheelId: '1', lastUsedWheelId: '1' })
      },
      
      // Wheel management
      addWheel: (name: string, description?: string) => {
        const id = Date.now().toString()
        const newWheel: WheelSet = {
          id,
          name,
          description,
          entries: [
            { id: `${id}-1`, label: 'Option 1', color: generateRandomColor(0) },
            { id: `${id}-2`, label: 'Option 2', color: generateRandomColor(1) }
          ],
          createdAt: new Date(),
          updatedAt: new Date()
        }
        
        set((state) => ({
          wheels: [...state.wheels, newWheel],
          selectedWheelId: id,
          lastUsedWheelId: id,
        }))
        
        return id
      },
      
      updateWheel: (id: string, updates: Partial<WheelSet>) => {
        set((state) => ({
          wheels: state.wheels.map((wheel) =>
            wheel.id === id
              ? { ...wheel, ...updates, updatedAt: new Date() }
              : wheel
          )
        }))
      },
      
      deleteWheel: (id: string) => {
        const state = get()
        if (state.wheels.length <= 1) {
          // Don't delete the last wheel
          return
        }
        
        let newSelectedWheelId = state.selectedWheelId
        let newLastUsedWheelId = state.lastUsedWheelId
        
        if (state.selectedWheelId === id) {
          // Select another wheel
          const otherWheel = state.wheels.find(w => w.id !== id)
          newSelectedWheelId = otherWheel?.id || null
        }
        
        if (state.lastUsedWheelId === id) {
          const otherWheel = state.wheels.find(w => w.id !== id)
          newLastUsedWheelId = otherWheel?.id || null
        }
        
        set({
          wheels: state.wheels.filter(wheel => wheel.id !== id),
          selectedWheelId: newSelectedWheelId,
          lastUsedWheelId: newLastUsedWheelId
        })
      },
      
      duplicateWheel: (id: string, newName?: string) => {
        const state = get()
        const wheelToDuplicate = state.wheels.find(w => w.id === id)
        if (!wheelToDuplicate) return ''
        
        const newId = Date.now().toString()
        const duplicatedWheel: WheelSet = {
          ...wheelToDuplicate,
          id: newId,
          name: newName || `${wheelToDuplicate.name} (Copy)`,
          entries: wheelToDuplicate.entries.map(entry => ({
            ...entry,
            id: `${newId}-${Date.now()}-${Math.random()}`
          })),
          createdAt: new Date(),
          updatedAt: new Date(),
          isDefault: false
        }
        
        set({
          wheels: [...state.wheels, duplicatedWheel],
          selectedWheelId: newId,
          lastUsedWheelId: newId
        })
        
        return newId
      },
      
      selectWheel: (id: string) => {
        set({ 
          selectedWheelId: id,
          lastUsedWheelId: id
        })
      },
      
      getSelectedWheel: () => {
        const state = get()
        return state.wheels.find(w => w.id === state.selectedWheelId) || null
      },
      
      // Entry management (works on selected wheel)
      addEntry: (label: string) => {
        const state = get()
        const selectedWheel = state.getSelectedWheel()
        if (!selectedWheel) return
        
        if (selectedWheel.entries.length >= 12) return
        
        const newEntry: WheelEntry = {
          id: `${selectedWheel.id}-entry-${Date.now()}`,
          label,
          color: generateRandomColor(selectedWheel.entries.length)
        }
        
        state.updateWheel(selectedWheel.id, {
          entries: [...selectedWheel.entries, newEntry]
        })
      },
      
      removeEntry: (entryId: string) => {
        const state = get()
        const selectedWheel = state.getSelectedWheel()
        if (!selectedWheel || selectedWheel.entries.length <= 2) return
        
        state.updateWheel(selectedWheel.id, {
          entries: selectedWheel.entries.filter(entry => entry.id !== entryId)
        })
      },
      
      updateEntry: (entryId: string, label: string) => {
        const state = get()
        const selectedWheel = state.getSelectedWheel()
        if (!selectedWheel) return
        
        state.updateWheel(selectedWheel.id, {
          entries: selectedWheel.entries.map(entry =>
            entry.id === entryId ? { ...entry, label } : entry
          )
        })
      },
      
      updateEntryColor: (entryId: string, color: string) => {
        const state = get()
        const selectedWheel = state.getSelectedWheel()
        if (!selectedWheel) return
        
        state.updateWheel(selectedWheel.id, {
          entries: selectedWheel.entries.map(entry =>
            entry.id === entryId ? { ...entry, color } : entry
          )
        })
      },
      
      randomizeColors: () => {
        const state = get()
        //const selectedWheel = state.getSelectedWheel()
        const selectedWheel = state.wheels.find(w => w.id === state.selectedWheelId)

        if (!selectedWheel) return

        const updatedEntries = selectedWheel.entries.map((entry, index) => ({
          ...entry,
          color: generateRandomColor(index),
        }));
        
        state.updateWheel(selectedWheel.id, {
           entries: [...updatedEntries]
        })
      },
      
      clearEntries: () => {
        const state = get()
        const selectedWheel = state.getSelectedWheel()
        if (!selectedWheel) return
        
        state.updateWheel(selectedWheel.id, {
          entries: [
            { id: `${selectedWheel.id}-1`, label: 'Option 1', color: generateRandomColor(0) },
            { id: `${selectedWheel.id}-2`, label: 'Option 2', color: generateRandomColor(1) }
          ]
        })
      },
      
      // Import/Export
      importWheel: (wheel: WheelSet) => {
        const newWheel = {
          ...wheel,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
          isDefault: false
        }
        
        set((state) => ({
          wheels: [...state.wheels, newWheel],
          selectedWheelId: newWheel.id,
          lastUsedWheelId: newWheel.id
        }))
        
        return newWheel.id
      },
      
      exportWheel: (id: string) => {
        const state = get()
        return state.wheels.find(w => w.id === id) || null
      }

    }),
    {
      name: 'wheel-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        wheels: state.wheels,
        selectedWheelId: state.selectedWheelId,
        lastUsedWheelId: state.lastUsedWheelId
      })
    }
  )
)


// Create context for store
const WheelStoreContext = createContext<WheelStore | undefined>(undefined)

// Provider component
export const WheelStoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const store = useWheelStore()
  return (
    <WheelStoreContext.Provider value={store}>
      {children}
    </WheelStoreContext.Provider>
  )
}

// Custom hook to use the store
export const useWheelStoreContext = () => {
  const context = useContext(WheelStoreContext)
  if (!context) {
    throw new Error('useWheelStore must be used within WheelStoreProvider')
  }
  return context
}

export { useWheelStore }