import AsyncStorage from '@react-native-async-storage/async-storage'

/**
 * Save a number to AsyncStorage under the given key.
 * @param key - The storage key (e.g., 'userScore')
 * @param value - The number to store
 */
export const saveNumber = async (key: string, value: number): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Failed to save number under key "${key}":`, error)
  }
}

/**
 * Load a number from AsyncStorage by key.
 * Returns the number if found, otherwise null.
 * @param key - The storage key
 */
export const loadNumber = async (key: string): Promise<number | null> => {
  try {
    const value = await AsyncStorage.getItem(key)
    if (value !== null) {
      // JSON.parse will convert the string back to a number
      return JSON.parse(value) as number
    }
    return null
  } catch (error) {
    console.error(`Failed to load number under key "${key}":`, error)
    return null
  }
}

/**
 * Remove a number entry from AsyncStorage.
 * @param key - The storage key to remove
 */
export const removeNumber = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key)
  } catch (error) {
    console.error(`Failed to remove key "${key}":`, error)
  }
}