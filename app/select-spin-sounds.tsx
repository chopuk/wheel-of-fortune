import React from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native'
import { useRouter } from 'expo-router'
import SoundItem from '../src/components/Sound/SoundItem'
import { useSoundStore } from '../src/store/SoundStore'
import SpinSoundDefinitions from '../src/config/spinSounds'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Sound, Origin } from '../src/types/index'
import { saveNumber } from '../src/store/myStorage'

const SPIN_SOUND_URI = 'spinSoundUri'

export default function SelectSpinSounds() {
  const router = useRouter()
  const { defaultSpinSound, setDefaultSpinSound } = useSoundStore()

  const handleSelectSound = async (sound: Sound) => {
    setDefaultSpinSound(sound)
    const uriIndex = Number(sound.id)
    await saveNumber(SPIN_SOUND_URI, uriIndex )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Spin Sound Selector</Text>
        <Text style={styles.subtitle}>Choose your default spin sound</Text>
      </View>

      {defaultSpinSound && (
          <View style={styles.currentSelection}>
            <Text style={styles.currentSelectionText}>
              Current: {defaultSpinSound.description}
            </Text>
          </View>
        )}

      <ScrollView style={styles.scrollView}>
        {SpinSoundDefinitions.map((sound) => (
          <SoundItem
            key={sound.id}
            origin={Origin.SpinSound}
            sound={sound}
            isDefault={defaultSpinSound?.id === sound.id}
            onSelect={() => handleSelectSound(sound)}
          />
        ))}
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
    backgroundColor: '#2d2831',
    marginBottom: 115
  },
  header: {
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#2d2831',
    borderBottomWidth: 1,
    borderBottomColor: '#85d61b',
    marginBottom: 15
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#abec11',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    color: '#aebe64',
    marginBottom:4
  },
  currentSelection: {
    backgroundColor: '#dbeafe',
    padding: 12,
    borderRadius: 8,
    marginTop: 0,
    marginHorizontal: 15,
    marginBottom: 5
  },
  currentSelectionText: {
    color: '#1d4ed8',
    fontWeight: '600',
    padding: 5
    ,
    marginHorizontal: 10
  },
  scrollView: {

  },
  footer: {
    position: 'absolute',
    bottom: -80,
    left: 0,
    right: 0,
    backgroundColor: '#2d2831',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#bddb0e',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  selectWinButton: {
    backgroundColor: '#2ab8db',
    padding: 8,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10
  },
  selectWinButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10
  },
  navButton: {
    backgroundColor: '#f04907',
    padding: 8,
    borderRadius: 12,
    alignItems: 'center'
  },
  navButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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