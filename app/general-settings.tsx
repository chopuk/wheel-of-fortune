import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSettingsStore } from '../src/store/SettingsStore'
import { loadNumber, saveNumber } from '../src/store/myStorage'

const RESULT_SOUND = 'playResultSound'
const RESULT_VOICE = 'playResultVoice'

export default function GeneralSettings() {

  const [playResultSound, setPlayResultSound] = useState(false)
  const [playResultVoice, setPlayResultVoice] = useState(false)

  useEffect(() => {
    const fetchSettings = async () => {
      const playResultSound = await loadNumber(RESULT_SOUND)
      if ( playResultSound !== null) {
        setPlayResultSound(playResultSound === 1 ? true : false)
      }

      // Optional: set a default if none exists
      if (playResultSound === null) {
        const defaultValue = 0
        await saveNumber(RESULT_SOUND, defaultValue)
        setPlayResultSound(false)
      }
      const playResultVoice = await loadNumber(RESULT_VOICE)
      if ( playResultVoice !== null) {
        setPlayResultVoice(playResultVoice === 1 ? true : false)
      }

      // Optional: set a default if none exists
      if (playResultVoice === null) {
        const defaultValue = 0
        await saveNumber(RESULT_VOICE, defaultValue)
        setPlayResultVoice(false)
      }
    }
    fetchSettings()
  }, [])

  const router = useRouter()
  const settings = useSettingsStore()

  // Toggle settings configuration
  const toggleSettings = [
    { 
      key: 'playSpinSound' as const, 
      label: 'Play Wheel Sound', 
      value: settings.playSpinSound 
    },
    { 
      key: 'showResultPopupBox' as const, 
      label: 'Show Result Popup Box', 
      value: settings.showResultPopupBox 
    },
    { 
      key: 'useHaptics' as const, 
      label: 'Use Haptic Feedback', 
      value: settings.useHaptics 
    }
  ]

  const handleResultSoundToggle = async () => {
    if (!playResultSound) {
      await saveNumber(RESULT_SOUND, 1) // true
      setPlayResultSound(true)
      if (playResultVoice) {
        await saveNumber(RESULT_VOICE, 0) //false
        setPlayResultVoice(false)
      }
    } else {
      const defaultValue = 0
      await saveNumber(RESULT_SOUND, defaultValue) // false
      setPlayResultSound(false)
    }
  }

  const handleResultVoiceToggle = async () => {
    if (!playResultVoice) {
      await saveNumber(RESULT_VOICE, 1) // true
      setPlayResultVoice(true)
      if (playResultSound) {
        await saveNumber(RESULT_SOUND, 0) //false
        setPlayResultSound(false)
      }
    } else {
      const defaultValue = 0
      await saveNumber(RESULT_VOICE, defaultValue) // false
      setPlayResultVoice(false)
    }
  }

  const handleLetteringToggle = (orientation: 'horizontal' | 'vertical') => {
    if (settings.wheelLetteringOrientation === 'vertical' && orientation === 'vertical') {
      settings.setLetteringOrientation('horizontal')
    } else if  ( settings.wheelLetteringOrientation === 'horizontal' && orientation === 'horizontal'){
        settings.setLetteringOrientation('vertical')
    } else {
      settings.setLetteringOrientation(orientation)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
        
        <View style={styles.header}>
          <Text style={styles.title}>General Settings</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Toggle Settings */}
        <View style={styles.section}>
          {toggleSettings.map((setting) => (
            <View key={setting.key} style={styles.settingRow}>
              <Text style={styles.settingLabel}>{setting.label}</Text>
              <Switch
                value={setting.value}
                onValueChange={() => settings.toggleSetting(setting.key)}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={setting.value ? '#007AFF' : '#f4f3f4'}
              />
            </View>
          ))}
          {/* <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Play Result Sound</Text>
            <Switch
              value={settings.playResultSound}
              onValueChange={handleResultSoundToggle}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={settings.playResultSound? '#007AFF' : '#f4f3f4'}
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Speak Result</Text>
            <Switch
              value={settings.speakResult}
              onValueChange={handleResultVoiceToggle}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={settings.speakResult? '#007AFF' : '#f4f3f4'}
            />
          </View> */}
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Play Result Sound</Text>
            <Switch
              value={playResultSound}
              onValueChange={handleResultSoundToggle}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={playResultSound? '#007AFF' : '#f4f3f4'}
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Speak Result</Text>
            <Switch
              value={playResultVoice}
              onValueChange={handleResultVoiceToggle}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={playResultVoice? '#007AFF' : '#f4f3f4'}
            />
          </View>
        </View>
        
        {/* Wheel Spin Length */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wheel Spin Duration</Text>
          <View style={styles.spinLengthContainer}>
            <Text style={styles.valueDisplay}>{settings.spinDuration} seconds</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.adjustButton, styles.decreaseButton,{ backgroundColor: settings.spinDuration > 1 ? '#34c759' : 'grey'}]}
                onPress={() => settings.setSpinDuration(settings.spinDuration - 1)}
                disabled={settings.spinDuration <= 1}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.adjustButton, styles.increaseButton,{ backgroundColor: settings.spinDuration < 10 ? '#ff3b30' : 'grey'}]}
                onPress={() => settings.setSpinDuration(settings.spinDuration + 1)}
                disabled={settings.spinDuration >= 10}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Wheel Spin Number */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Number Of Wheel Spins</Text>
          <View style={styles.spinLengthContainer}>
            <Text style={styles.valueDisplay}>{settings.numberOfSpins} rotations</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.adjustButton, styles.decreaseButton,{ backgroundColor: settings.numberOfSpins > 1 ? '#34c759' : 'grey'}]}
                onPress={() => settings.setNumberOfSpins(settings.numberOfSpins - 1)}
                disabled={settings.numberOfSpins <= 1}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.adjustButton, styles.increaseButton,{ backgroundColor: settings.numberOfSpins < 10 ? '#ff3b30' : 'grey'}]}
                onPress={() => settings.setNumberOfSpins(settings.numberOfSpins + 1)}
                disabled={settings.numberOfSpins >= 10}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        
        {/* Font Size */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Font Size</Text>
          <View style={styles.fontSizeContainer}>
            <Text style={styles.valueDisplay}>{settings.wheelLetteringFontSize} pt</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.adjustButton, styles.decreaseButton,{ backgroundColor: settings.wheelLetteringFontSize > 8 ? '#34c759' : 'grey'}]}
                onPress={() => settings.setFontSize(settings.wheelLetteringFontSize - 1)}
                disabled={settings.wheelLetteringFontSize <= 8}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.adjustButton, styles.increaseButton,{ backgroundColor: settings.wheelLetteringFontSize < 22 ? '#ff3b30' : 'grey'}]}
                onPress={() => settings.setFontSize(settings.wheelLetteringFontSize + 1)}
                disabled={settings.wheelLetteringFontSize >= 22}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

         {/* Letter Orientation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Letter Orientation</Text>
          <View style={styles.fontSizeContainer}>
            <View style={styles.buttonGroup}>
                <Text style={styles.settingLabel}>Horizontal</Text>
                <Switch
                  value={settings.wheelLetteringOrientation === 'horizontal'}
                  onValueChange={() => handleLetteringToggle('horizontal')}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={settings.wheelLetteringOrientation === 'horizontal' ? '#007AFF' : '#f4f3f4'}
                />
                <Text style={styles.settingLabel}>Vertical</Text>
                <Switch
                  value={settings.wheelLetteringOrientation === 'vertical'}
                  onValueChange={() => handleLetteringToggle('vertical')}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={settings.wheelLetteringOrientation === 'vertical' ? '#007AFF' : '#f4f3f4'}
                />
            </View>
          </View>
        </View>
        
        {/* Spacer for bottom button */}
        <View style={styles.spacer} />
      </ScrollView>
      
      {/* Navigation Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.acceptButtonText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.back()}
        >
          <Text style={styles.acceptButtonText}>Settings Menu</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d2831'
  },
  scrollView: {
    flex: 1
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#2d2831',
    borderBottomWidth: 1,
    borderBottomColor: '#f3ef0b'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#abec11'
  },
  section: {
    backgroundColor: '#e4d5de',
    marginTop: 16,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 10,
    marginHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333'
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    flex: 1
  },
  spinLengthContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5
  },
  fontSizeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5
  },
  valueDisplay: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    minWidth: 40
  },
  buttonGroup: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  adjustButton: {
    width: 36,
    height: 36,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 20
  },
  decreaseButton: {
    backgroundColor: '#ff3b30'  
  },
  increaseButton: {
    backgroundColor: '#34c759'
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },
  groupContainer: {
    backgroundColor: '#fff',
    marginTop: 20,
    marginHorizontal: 16,
    padding: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  orientationContainer: {
    marginTop: 10
  },
  spacer: {
    height: 100
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    left: 0,
    right: 0,
    backgroundColor: '#2d2831',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e6d814',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  settingsButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: 160
  },
  homeButton: {
    backgroundColor: '#18a82b',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: 160
  },
  acceptButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600'
  }
})