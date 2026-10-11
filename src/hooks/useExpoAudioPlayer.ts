import { useAudioPlayer } from 'expo-audio'
import { useState, useCallback, useEffect } from 'react'

export function useExpoAudioPlayer(audioFile: any) {
  // expo-audio provides the player directly from its hook
  const player = useAudioPlayer(audioFile)
  const [isPlaying, setIsPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)

  // Track playback state
  useEffect(() => {
    // Subscribe to playback status updates if needed
    // expo-audio doesn't have a built-in status listener like expo-av,
    // so we poll for updates (or you could use the player's properties directly)
    const interval = setInterval(() => {
      if (player) {
        setIsPlaying(player.playing)
        setPosition(player.currentTime * 1000) // Convert seconds to milliseconds
        setDuration(player.duration * 1000)
      }
    }, 100)
    
    return () => clearInterval(interval)
  }, [player])

  const playSound = useCallback(() => {
    try {
      player.play()
    } catch (error) {
      console.log('Error playing sound:', error)
    }
  }, [player])

  const stopSound = useCallback(() => {
    try {
      player.seekTo(0)
      player.pause()
      setIsPlaying(false)
      setPosition(0)
    } catch (error) {
      console.log('Error stopping sound:', error)
    }
  }, [player])

  const pauseSound = useCallback(() => {
    try {
      player.pause()
    } catch (error) {
      console.log('Error pausing sound:', error)
    }
  }, [player])

  const resumeSound = useCallback(() => {
    try {
      player.play()
    } catch (error) {
      console.log('Error resuming sound:', error)
    }
  }, [player])

  const restartSound = useCallback(() => {
    try {
      player.seekTo(0)
      player.play()
    } catch (error) {
      console.log('Error restarting sound:', error)
    }
  }, [player])

  const seekSound = useCallback((positionMillis: number) => {
    try {
      player.seekTo(positionMillis / 1000) // Convert milliseconds to seconds
      setPosition(positionMillis)
    } catch (error) {
      console.log('Error seeking sound:', error)
    }
  }, [player])

  // Cleanup is handled automatically by useAudioPlayer hook
  // No need for manual cleanup in useEffect

  return {
    playSound,
    stopSound,
    pauseSound,
    resumeSound,
    restartSound,
    seekSound,
    isPlaying,
    isLoading: false, // expo-audio doesn't expose loading state directly
    position,
    duration,
    progress: duration > 0 ? position / duration : 0,
    // Direct access to the player if needed
    player
  }
}