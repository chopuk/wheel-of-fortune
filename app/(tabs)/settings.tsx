import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native'
import { router } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'

type Category = {
  id: string
  name: string
  route: string
}

const categories: Category[] = [
  { id: 'general', name: 'General', route: '/general-settings' },
  { id: 'spinSound', name: 'Spin Sound', route: '/select-spin-sounds' },
  { id: 'resultSound', name: 'Result Sound', route: '/select-result-sounds' },
  { id: 'resultVoice', name: 'Result Voice', route: '/select-result-voice' },
  { id: 'about', name: 'About Spin The Wheel', route: '/about' }
] 

export default function SettingsCategoriesScreen() {

  const handleCategoryPress = (route: string) => {
    router.push(route as any)
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
          colors={['#a48c4a','#a049a3','#499ba3']}
          style={StyleSheet.absoluteFill}
      />
      <View style={styles.list}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.item}
            onPress={() => handleCategoryPress(category.route)}
            activeOpacity={0.7}
          >
            <Text style={styles.itemText}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d2831',
  },
  list: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  item: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333333', // subtle separator
  },
  itemText: {
    color: '#FFFFFF', // white text
    fontSize: 18,
    fontWeight: '500',
  },
  fullWidthButton: {
    marginTop: 0,
    marginHorizontal: 20,
    marginBottom: 0
  }
})