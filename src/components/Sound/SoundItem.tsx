import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from 'react-native'
import { Sound, Origin } from '../../types/index'

import { useSoundPlayer } from '../../hooks/useSoundPlayer'

interface SoundItemProps {
  origin: number
  sound: Sound
  isDefault: boolean
  onSelect: () => void
}

export default function SoundItem({ origin, sound, isDefault, onSelect }: SoundItemProps) {

  const soundPlayer = useSoundPlayer(false,origin)

  const handlePlayPress = () => {
    if (soundPlayer.isPlaying) {
      soundPlayer.stopSound()
    } else {
      soundPlayer.playSound(sound.uri)
    }
  }

  return (
    <View style={[styles.container, { borderColor: isDefault ? '#10b981' : '#cfd4dd' } ]}>
      <Text
        style={[
          styles.description,
          { color: isDefault ? '#10b981' : '#3b82f6' }
        ]}>
        {sound.description}
      </Text>
      
      <TouchableOpacity
        style={[styles.button1, styles.playButton]}
        onPress={handlePlayPress}
        disabled={soundPlayer.isLoading}>
        {soundPlayer.isLoading ? (
          <ActivityIndicator size="small" color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>
            {soundPlayer.isPlaying ? '⏸️' : '▶️'}
          </Text>
        )}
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