import { Audio } from 'expo-av'
import { useState, useRef, useCallback, useEffect } from 'react'
import SpinSoundDefinitions, { spinURI } from '../../src/config/spinSounds'
import ResultSoundDefinitions, { resultURI } from '../../src/config/resultSounds'
import { loadNumber } from '../../src/store/myStorage'
import { Origin } from '../../src/types/index'

const SPIN_SOUND_URI = 'spinSoundUri'
const RESULT_SOUND_URI = 'resultSoundUri'

export function useSoundPlayer(isLooping: boolean, origin: number) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const soundRef = useRef<Audio.Sound>(null)

  const loadSound = useCallback(async (passedAudioFile?: any) => {
    try {
      setIsLoading(true)
      
      // Clean up existing sound
      if (soundRef.current) {
        await soundRef.current.unloadAsync()
        soundRef.current = null
      }

      let storedAudiofile

      if (!passedAudioFile && origin === Origin.SpinWheelSpin ) {
        const value = await loadNumber(SPIN_SOUND_URI)
        if ( value !== null) {
          const filteredSounds = SpinSoundDefinitions.filter((sound) => sound.id === value.toString())
          const index = Number(filteredSounds[0].id) - 1
          storedAudiofile = spinURI[index]
        } else {
          storedAudiofile = spinURI[0]
        }
      }

      if (!passedAudioFile && origin === Origin.SpinWheelResult ) {
        const value = await loadNumber(RESULT_SOUND_URI)
        if ( value !== null) {
          const filteredSounds = ResultSoundDefinitions.filter((sound) => sound.id === value.toString())
          const index = Number(filteredSounds[0].id) - 1
          storedAudiofile = resultURI[index]
        } else {
          storedAudiofile = resultURI[0]
        }
      }
      
      const { sound } = await Audio.Sound.createAsync(
        passedAudioFile ? passedAudioFile: storedAudiofile,
        { 
          shouldPlay: false,
          progressUpdateIntervalMillis: 500,
          isLooping: isLooping
        },
        (status) => {
          if (status.isLoaded) {
            setIsPlaying(status.isPlaying)
            setPosition(status.positionMillis)
            setDuration(status.durationMillis || 0)
          }
        }
      )

      soundRef.current = sound
      return true
    } catch (error) {
      console.log('Error loading sound:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  const playSound = useCallback(async (audiofile?: any) => {

    try {
      if (soundRef.current) {
        const loaded = audiofile ? await loadSound(audiofile) : await loadSound()
        if (!loaded) return
      }

      const status = await soundRef.current?.getStatusAsync()
      
      if (status?.isLoaded) {
        if (status.isPlaying) {
          await soundRef.current?.pauseAsync()
        } else {
          await soundRef.current?.playAsync()
        }
      } else {
        // Reload if not loaded
        audiofile ? await loadSound(audiofile) : await loadSound()
        await soundRef.current?.playAsync()
      }
    } catch (error) {
      console.log('Error playing sound:', error)
      // Attempt to recover
      audiofile ? await loadSound(audiofile) : await loadSound()
    }
  }, [loadSound])

  // NEW: Stop sound functionality
  const stopSound = useCallback(async (audiofile?: any) => {
    try {
      if (!soundRef.current) {
        console.log('No sound to stop')
        return
      }

      const status = await soundRef.current.getStatusAsync()
      
      if (status.isLoaded) {
        // Stop the sound and reset position to beginning
        await soundRef.current.stopAsync()
        setIsPlaying(false)
        setPosition(0)
      } else {
        console.log('Sound is not loaded, cannot stop')
        // Reload the sound for next use
        audiofile ? await loadSound(audiofile) : await loadSound()
      }
    } catch (error) {
      console.log('Error stopping sound:', error)
      
      // If stop fails, try to reload the sound
      try {
        audiofile ? await loadSound(audiofile) : await loadSound()
      } catch (reloadError) {
        console.log('Error reloading after stop failure:', reloadError)
      }
    }
  }, [loadSound])

  // NEW: Pause sound functionality
  const pauseSound = useCallback(async () => {
    try {
      if (!soundRef.current) {
        console.log('No sound to pause')
        return
      }

      const status = await soundRef.current.getStatusAsync()
      
      if (status.isLoaded && status.isPlaying) {
        await soundRef.current.pauseAsync()
        setIsPlaying(false)
        console.log('Sound paused at position:', status.positionMillis)
      }
    } catch (error) {
      console.log('Error pausing sound:', error)
    }
  }, [])

  // NEW: Resume sound functionality
  const resumeSound = useCallback(async (audiofile?: any) => {
    try {
      if (!soundRef.current) {
        const loaded = audiofile ? await loadSound(audiofile) : await loadSound()
        if (!loaded) return
      }

      const status = await soundRef.current?.getStatusAsync()
      
      if (status?.isLoaded && !status.isPlaying) {
        await soundRef.current?.playAsync()
        setIsPlaying(true)
        console.log('Sound resumed from position:', status.positionMillis)
      }
    } catch (error) {
      console.log('Error resuming sound:', error)
    }
  }, [loadSound])

  // NEW: Restart sound from beginning
  const restartSound = useCallback(async (audiofile?: any) => {
    try {
      if (!soundRef.current) {
        audiofile ? await loadSound(audiofile) : await loadSound()
      }

      const status = await soundRef.current?.getStatusAsync()
      
      if (status?.isLoaded) {
        await soundRef.current?.setPositionAsync(0)
        await soundRef.current?.playAsync()
        setIsPlaying(true)
        setPosition(0)
        console.log('Sound restarted from beginning')
      } else {
        audiofile ? await loadSound(audiofile) : await loadSound()
        await soundRef.current?.playAsync()
      }
    } catch (error) {
      console.log('Error restarting sound:', error)
    }
  }, [loadSound])

  // NEW: Seek to specific position
  const seekSound = useCallback(async (positionMillis: number) => {
    try {
      if (!soundRef.current) {
        console.log('No sound to seek')
        return
      }

      const status = await soundRef.current.getStatusAsync()
      
      if (status.isLoaded) {
        await soundRef.current.setPositionAsync(positionMillis)
        setPosition(positionMillis)
        console.log('Sound seeked to:', positionMillis)
      }
    } catch (error) {
      console.log('Error seeking sound:', error)
    }
  }, [])

  // NEW: Get current status
  const getSoundStatus = useCallback(async () => {
    try {
      if (!soundRef.current) {
        return null
      }

      const status = await soundRef.current.getStatusAsync()
      return status
    } catch (error) {
      console.log('Error getting sound status:', error)
      return null
    }
  }, [])

  // Cleanup
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync()
      }
    }
  }, [])

  return { 
    playSound, 
    stopSound,        // New
    pauseSound,       // New
    resumeSound,      // New
    restartSound,     // New
    seekSound,        // New
    getSoundStatus,   // New
    isPlaying, 
    isLoading,
    position,         // Current playback position
    duration,         // Total duration
    progress: duration > 0 ? position / duration : 0 // Playback progress (0-1)
  }
}