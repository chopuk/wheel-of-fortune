import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native'
import { useRouter } from 'expo-router'
import VoiceItem from '../src/components/Voice/VoiceItem'
import { SafeAreaView } from 'react-native-safe-area-context'
import * as Speech from 'expo-speech'
import { useVoiceStore } from '../src/store/VoiceStore'
import { loadNumber, saveNumber } from '../src/store/myStorage'
// en-GB = British, en-US = American, en-AU = Australian en-IN = Indian

const RESULT_VOICE = 'resultVoice'

export default function SelectResultVoice() {
  const router = useRouter()
  //const { defaultVoice, setDefaultVoice } = useVoiceStore()

  const [ voiceList, setVoiceList ] = useState<Speech.Voice[] | null>(null)
  const [ voiceName, setVoiceName ] = useState('')
  const [ defaultVoice, setDefaultVoice ] = useState('')

  const handleSelectVoice = async (voice: Speech.Voice) => {
    if (voiceList) {
      const voiceIndex = voiceList.findIndex(obj => obj.identifier === voice.identifier) + 1
      setVoiceName('Voice ' + voiceIndex)
      setDefaultVoice(voiceList[voiceIndex-1].identifier)
      //setDefaultVoice(voice)
      await saveNumber(RESULT_VOICE, voiceIndex-1)
    }
  }

  useEffect(() => {
    const getVoices = async () => {
    try {
      const storedVoice = await loadNumber(RESULT_VOICE) || null
      const voices = await Speech.getAvailableVoicesAsync()
      const filteredVoices = voices.filter((voice) => voice.language.startsWith('en-'))
      setVoiceList(filteredVoices)
      if (storedVoice) {
        setDefaultVoice(filteredVoices[storedVoice].identifier)
        setVoiceName('Voice ' + Number(storedVoice + 1))
      } else {
        setDefaultVoice(filteredVoices[0].identifier)
        setVoiceName('Voice 1')
      }
      } catch (err) {
        console.log('error in useEffect:' + err)
      }
    }
    getVoices()
}, [])

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Result Voice Selector</Text>
        <Text style={styles.subtitle}>Choose your default result voice</Text>
      </View>

      {voiceName && (
          <View style={styles.currentSelection}>
            <Text style={styles.currentSelectionText}>
              Current: {voiceName}
            </Text>
          </View>
        )}

      <ScrollView style={styles.scrollView}>
        {voiceList?.map((voice, index) => (
          <VoiceItem
            key={voice.identifier}
            voiceName={index + 1}
            voice={voice}
            isDefault={defaultVoice === voice.identifier}
            onSelect={() => handleSelectVoice(voice)}
          />
        ))}
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.replace('/')}
          // onPress={() => router.replace('/spin-wheel')}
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