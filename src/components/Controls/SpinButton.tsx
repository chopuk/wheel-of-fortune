import React from 'react'
import { View, Text, Alert, StyleSheet } from 'react-native'
import { Button } from '../common/Button'
//import { useSound } from '../../hooks/useSound'

interface SpinButtonProps {
  onSpin: () => Promise<void> | void
  isSpinning: boolean
  canSpin: boolean
  buttonText?: string
}

export const SpinButton: React.FC<SpinButtonProps> = ({
  onSpin,
  isSpinning,
  canSpin,
  buttonText = ''
}) => {
  //const { play } = useSound()

  const handleSpin = async () => {
    try {
      //play('spin')
      await onSpin()
    } catch (error) {
      console.error('Spin error:', error)
      Alert.alert('Error', 'Failed to spin the wheel')
    }
  }

  return (
    <View style={styles.container}>
      <Button
        title={isSpinning ? 'Spinning...' : buttonText}
        onPress={handleSpin}
        disabled={!canSpin || isSpinning}
        //loading={isSpinning}
        style={styles.button}
        variant={isSpinning ? 'danger' : 'primary'}
      />
      {!canSpin && (
        <Text style={styles.warningText}>
          Add at least 2 options to spin
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 10,
    alignItems: 'center'
  },
  button: {
    width: '100%'
  },
  warningText: {
    marginTop: 10,
    color: '#ff4444',
    fontStyle: 'italic'
  }
})