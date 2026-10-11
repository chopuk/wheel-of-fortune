import React from 'react'
import { View, StyleSheet, Dimensions } from 'react-native'
import Svg, { Path, G } from 'react-native-svg'
import { WheelSegment } from './WheelSegment'
import { Pointer } from './Pointer'
import { WheelEntry } from '../../types'
import { calculateSegmentAngles } from '../../utils/wheelCalculations'

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const WHEEL_SIZE = Math.min(SCREEN_WIDTH - 40, 400)
const CENTER = WHEEL_SIZE / 2
const WHEEL_RADIUS = WHEEL_SIZE / 2

interface WheelProps {
  entries: WheelEntry[]
  rotation: number
  fontSize: number
  letterOrientation: 'horizontal' | 'vertical'
}

export const Wheel: React.FC<WheelProps> = ({ entries, rotation, fontSize , letterOrientation}) => {
  const segments = calculateSegmentAngles(entries)

  return (
    <View style={styles.wheelContainer}>
      <Svg
        width={WHEEL_SIZE}
        height={WHEEL_SIZE}
        style={[
          styles.wheel,
          { transform: [{ rotate: `${rotation}deg` }] }
        ]}
      >
        {segments.map((segment) => (
          <WheelSegment
            key={`segment-${segment.index}`}
            {...segment}
            center={CENTER}
            radius={WHEEL_RADIUS}
            fontSize={fontSize}
            letterOrientation={letterOrientation}
          />
        ))}
        
        {/* Center circle */}
        <G>
          <Path
            d={`M ${CENTER} ${CENTER} m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0`}
            fill="#fff"
            stroke="#333"
            strokeWidth="3"
          />
        </G>
      </Svg>
      <Pointer />
    </View>
  )
}

const styles = StyleSheet.create({
  wheelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    position: 'relative'
  },
  wheel: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10
  }
})