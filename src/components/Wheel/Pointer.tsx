import React from 'react'
import { View, StyleSheet } from 'react-native'

interface PointerProps {
  size?: number
  color?: string
}

export const Pointer: React.FC<PointerProps> = ({
  size = 30,
  color = '#ff4444',
}) => {
  return (
    <View
      style={[
        styles.pointer,
        {
          borderLeftWidth: size/2,
          borderRightWidth: size/2,
          borderTopWidth: size,
          borderTopColor: color
        }
      ]}
    />
  )
}

const styles = StyleSheet.create({
  pointer: {
    position: 'absolute',
    top: -20,
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent'
  }
})