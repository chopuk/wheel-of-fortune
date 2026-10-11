import React, { forwardRef, useImperativeHandle } from 'react'
import { View, Text, StyleSheet } from 'react-native'

interface CurrentEntryDisplayProps {
  entry: string
  isSpinning: boolean
}

export interface CurrentEntryDisplayRef {
  getValue: () => string
}

export const CurrentEntryDisplay = forwardRef<
  CurrentEntryDisplayRef,
  CurrentEntryDisplayProps
>(({ entry, isSpinning }, ref) => {
  useImperativeHandle(ref, () => ({
    getValue: () => entry
  }))

  return (
    <View style={[styles.container, { backgroundColor: isSpinning ? '#494343' : '#616edb' }]}>
      <Text style={[styles.entry, { color: isSpinning ? '#ffff00' : '#333' } ]} numberOfLines={1} ellipsizeMode="tail">
        {entry || 'None'}
      </Text>
    </View>
  )
})

// export const CurrentEntryDisplay: React.FC<CurrentEntryDisplayProps> = ({
//   entry
// }) => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.entry} numberOfLines={1} ellipsizeMode="tail">
//         {entry || 'None'}
//       </Text>
//     </View>
//   )
// }

//{ borderColor: isDefault ? '#10b981' : '#cfd4dd' } 

const styles = StyleSheet.create({
  container: {
    //backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 20,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  entry: {
    fontSize: 24,
    fontWeight: 'bold',
    //color: '#333',
    textAlign: 'center'
  }
})