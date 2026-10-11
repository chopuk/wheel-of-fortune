import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from 'react-native'
//import { Voice, VoiceQuality } from '../../types/index'
import * as Speech from 'expo-speech'

interface VoiceItemProps {
  voiceName: number
  voice: Speech.Voice
  isDefault: boolean
  onSelect: () => void
}

const greetings = [
  'Hello there, this is how my voice sounds.',
  'Please pick me. I know you want to.',
  'The rain in Spain falls mainly on the plain.',
  'Peter Piper picked a peck of pickled peppers.',
  'My voice is way better than all the rest. Pick me.',
  'Life is like a box of chocolates. You never know what youre gonna get.',
  'Birds of a feather flock together.',
  'Absence makes the heart grow fonder.',
  'If it aint broke, dont fix it.',
  'Dont put all your eggs in one basket'
]

export default function VoiceItem({ voiceName, voice, isDefault, onSelect }: VoiceItemProps) {

  const [isPlaying, setIsPlaying] = useState(false)

  const startVoice = async () => {
    try {
      setIsPlaying(true)
      const options= { 
        voice: voice.identifier,
        onDone: () => {
          setIsPlaying(false)
        }
      }
      const randomSaying = Math.floor(Math.random() * greetings.length)
      Speech.speak(greetings[randomSaying], options)

    } catch (error) {
      console.error('Error playing voice:', error)
    }
  }

  const stopVoice = async () => {
    Speech.stop()
    setIsPlaying(false)
  }

  const handlePlayPress = () => {
    if (isPlaying) {
      stopVoice()
    } else {
      startVoice()
    }
  }

  return (
    <View style={[styles.container, { borderColor: isDefault ? '#10b981' : '#cfd4dd' } ]}>
      <Text
        style={[
          styles.description,
          { color: isDefault ? '#10b981' : '#3b82f6' }
        ]}>
        Voice {voiceName}
      </Text>
      
      <TouchableOpacity
              style={[styles.button1, styles.playButton]}
              onPress={handlePlayPress}>
          <Text style={styles.buttonText}>
            {isPlaying ? '⏸️' : '▶️'}
          </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.button, styles.selectButton]}
        onPress={onSelect}>
        <Text style={styles.buttonText}>
          {isDefault ? '✅' : 'Select'}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 16,
    backgroundColor: '#e4d5de',
    borderRadius: 12,
    borderWidth:2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  description: {
    flex: 2,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'left'
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
    marginLeft: 8,
    width: 80,
    alignItems: 'center'
  },
  button1: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
    marginLeft: 8,
    width: 60,
    alignItems: 'center'
  },
  playButton: {
    backgroundColor: '#3b82f6'
  },
  selectButton: {
    backgroundColor: '#6366f1'
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14
  }
})