import { Ionicons } from '@expo/vector-icons'
import { router, useFocusEffect } from 'expo-router'
import React, { useCallback, useMemo, useState, useRef, useEffect } from 'react'
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native'
import { SpinButton } from '../../src/components/Controls/SpinButton'
import { Button } from '../../src/components/common/Button'
import { CurrentEntryDisplay, CurrentEntryDisplayRef } from '../../src/components/Display/CurrentEntryDisplay'
import { Wheel } from '../../src/components/Wheel/Wheel'
import { useWheelSpin } from '../../src/hooks/useWheelSpin'
import { useSoundStore } from '../../src/store/SoundStore'
import { useSettingsStore } from '../../src/store/SettingsStore'
import { useWheelStore } from '../../src/store/WheelStore'
import { calculateTopEntry } from '../../src/utils/wheelCalculations'
import { SafeAreaView } from 'react-native-safe-area-context'
import * as Speech from 'expo-speech'
import { useVoiceStore } from '../../src/store/VoiceStore'
import { useSoundPlayer } from '../../src/hooks/useSoundPlayer'
import { useExpoAudioPlayer } from '../../src/hooks/useExpoAudioPlayer'
import { useHapticController } from '../../src/hooks/useHapticsController'
import ConfettiCannon from 'react-native-confetti-cannon'
import { loadNumber, saveNumber } from '../../src/store/myStorage'
import { Origin } from '../../src/types/index'

const PLAY_RESULT_SOUND = 'playResultSound'
const PLAY_RESULT_VOICE = 'playResultVoice'
const RESULT_VOICE = 'resultVoice'

const spinTheWheel = () => {

  const playResultSound = useRef(false)
  const playResultVoice = useRef(false)
  const myOptions = useRef('')

  const [ defaultVoice, setDefaultVoice ] = useState('')

  useFocusEffect(
    useCallback(() => {
      const fetchSettings = async () => {
        let value
        value = await loadNumber(PLAY_RESULT_SOUND)
        if ( value !== null) {
          playResultSound.current = value === 1 ? true : false
        } else {
          playResultSound.current = true
          await saveNumber(PLAY_RESULT_SOUND, 1)
        }
        value = await loadNumber(PLAY_RESULT_VOICE)
        if ( value !== null) {
          playResultVoice.current = value === 1 ? true : false
        } else {
          playResultVoice.current = false
          await saveNumber(PLAY_RESULT_VOICE, 0)
        }
      }
      fetchSettings()
    }, [])
  )

  useFocusEffect(
    useCallback(() => {
      const getVoices = async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync()
        const filteredVoices = voices.filter((voice) => voice.language.startsWith('en-'))
        const value = await loadNumber(RESULT_VOICE)
        if ( value !== null) {
          myOptions.current=filteredVoices[value].identifier
          setDefaultVoice(filteredVoices[value].identifier)
        } else {
          setDefaultVoice(filteredVoices[0].identifier)
        }
        } catch (err) {
          console.log('error in useEffect:' + err)
        }
      }
      getVoices()
    }, [])
  )


  const confettiRef = useRef<any>(null)
  const [showConfetti, setShowConfetti] = useState(false)

  const { startHaptics, stopHaptics } = useHapticController()

  const { getDefaultSpinSound,
          getDefaultResultSound,
          defaultSpinSound,
          defaultResultSound } = useSoundStore()

  const { getPlaySpinSound,
          getPlayResultSound, 
          getShowResultPopupBox, 
          getSpinDuration,
          getSpeakResult,
          //playResultSound,
          playSpinSound,
          speakResult,
          showResultPopupBox,
          wheelLetteringFontSize,
          wheelLetteringOrientation,
          showConfettiEffects,
          useHaptics } = useSettingsStore()
        
  // const { playSound, stopSound, isPlaying, isLoading } = useSoundPlayer(
  //   getDefaultSpinSound().uri
  // )
  
  const spinPlayer = useSoundPlayer(true,Origin.SpinWheelSpin)
  const resultPlayer = useSoundPlayer(false,Origin.SpinWheelResult)
  // const spinPlayer = useSoundPlayer(resultSoundUri, true)
  // const resultPlayer = useSoundPlayer(resultSoundUri,false)  

  const expoSpinPlayer = useExpoAudioPlayer(getDefaultSpinSound().uri)
  const expoResultPlayer = useExpoAudioPlayer(getDefaultResultSound().uri)

  //const { defaultVoice,getDefaultVoice}  = useVoiceStore()
  //const options = { voice: getDefaultVoice()?.identifier}

  // Get specific values from the store to ensure re-renders
  const selectedWheelId = useWheelStore((state) => state.selectedWheelId)
  const wheels = useWheelStore((state) => state.wheels)
  const selectedWheel = wheels.find(w => w.id === selectedWheelId)

  const { selectWheel,
          randomizeColors,
          getSelectedWheel } = useWheelStore()
       
  //const [currentTopEntry, setCurrentTopEntry] = useState<string>('')
  const [showWheelSelector, setShowWheelSelector] = useState(false)
  const entryDisplayRef = useRef<CurrentEntryDisplayRef>(null)

  //const selectedWheel = useMemo(() => getSelectedWheel(), [getSelectedWheel, selectedWheelId])
  
  const { rotation, isSpinning, spin } = useWheelSpin(
            selectedWheel?.entries || [],
            selectedWheelId as string)

  // Calculate current top entry in real-time - useMemo ensures it updates with rotation
  const currentTopEntry = useMemo(() => {
    if (!selectedWheel || !selectedWheel.entries || selectedWheel.entries.length === 0) {
      return ''
    }
    
    try {
      const entry = calculateTopEntry(
        rotation, 
        selectedWheel.entries
      );
      return entry;
    } catch (error) {
      console.error('Error calculating top entry:', error);
      return ''
    }
  }, [rotation, selectedWheel]) // This will update whenever rotation changes

  const handleSpinComplete = useCallback ( async () => {
    if (!entryDisplayRef.current) return

    // if (showConfettiEffects) {
    //   setShowConfetti(true)
    //   setTimeout(() => {
    //     setShowConfetti(false)
    //   }, 4000)
    // }
    
    if (playResultSound.current) {
        resultPlayer.playSound()
    }

    
    const winningText = entryDisplayRef.current.getValue()
    const wheelDescription = getSelectedWheel()?.description || ''

    if (playResultVoice.current) {
      setTimeout(() => {
        Speech.speak(wheelDescription, {voice: myOptions.current})
        Speech.speak(winningText, {voice: myOptions.current})
      }, 0)
    }

    if (!showResultPopupBox) return

    Alert.alert(
      wheelDescription ,
      `........   ${winningText} `,
      [
        { text: 'OK', style: 'default' },
        { 
          text: 'Spin Again', 
          style: 'cancel', 
          onPress: () => {
            handleSpin()
          }
        }
      ]
    )

  }, [])
  
  const handleSpin = useCallback(async () => {
 
    setShowConfetti(false)
    let amit = getSpinDuration() * 1000
    if (isSpinning || (selectedWheel?.entries.length || 0 ) < 2) return
    if (playSpinSound) {
      spinPlayer.playSound()
      if (useHaptics) {
        startHaptics(200)
      }
      
      //expoSpinPlayer.playSound()
      setTimeout(() => {
        spinPlayer.stopSound()
        if (useHaptics) {
          stopHaptics()
        }
        //expoSpinPlayer.stopSound()
      }, amit )
    }
    try {
      spin(handleSpinComplete)
    } catch (error) {
      console.error('Spin error:', error)
      Alert.alert('Error', 'Failed to spin the wheel')
    }
  }, [isSpinning, selectWheel, spin, handleSpinComplete ])

  const handleSelectWheel = (wheelId: string) => {
    selectWheel(wheelId)
    setShowWheelSelector(false)
    // router.replace('/spin-wheel')
    router.replace('/')
  }
  
  const handleCreateNewWheel = () => {
    setShowWheelSelector(false)
    router.push('/manage-wheels')
  }

  const handleModalClose= () => {
    setShowWheelSelector(false)
    //router.push('/spin-wheel')
  }

  const wrapperRef = useRef<View>(null)

  // If no wheel is selected or no wheels exist
  if (!selectedWheel || wheels.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Ionicons name="alert-circle-outline" size={64} color="#ff9800" />
          <Text style={styles.emptyTitle}>No Wheels Available</Text>
          <Text style={styles.emptyText}>
            You need to create a wheel first
          </Text>
          <Button
            title="Create Wheel"
            onPress={() => router.push('/manage-wheels')}
            variant="primary"
            style={styles.emptyButton}
          />
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>

        {/* Wheel Selector Header */}
        <TouchableOpacity
          style={styles.wheelSelector}
          onPress={() => setShowWheelSelector(true)}
        >
          <View style={styles.wheelSelectorContent}>
            <View style={styles.selectedWheelInfo}>
              <Text style={styles.selectedWheelName}>{selectedWheel.name}</Text>
              {selectedWheel.description && (
                <Text style={styles.selectedWheelDescription} numberOfLines={1}>
                  {selectedWheel.description}
                </Text>
              )}
            </View>
            <Text style={styles.changeText}>Change</Text>
          </View>
        </TouchableOpacity>
        
        <View style={styles.header}>
          <Text style={styles.title}>Ready to Spin!</Text>
          <Text style={styles.subtitle}>
            {selectedWheel.entries.length} options selected
          </Text>
        </View>
        
        <TouchableOpacity
          onPress={randomizeColors}
          activeOpacity={1}>
          <Wheel 
            entries={selectedWheel.entries} 
            rotation={rotation} 
            fontSize={wheelLetteringFontSize}
            letterOrientation={wheelLetteringOrientation}
          />
        </TouchableOpacity>

        <CurrentEntryDisplay 
          ref={entryDisplayRef}
          entry={currentTopEntry}
          isSpinning={isSpinning}
        />
        
        <SpinButton
          onSpin={handleSpin}
          isSpinning={isSpinning}
          canSpin={selectedWheel.entries.length >= 2}
          buttonText="🎯 SPIN THE WHEEL!"
        />

        {showConfetti && (
          <ConfettiCannon
            count={300}
            origin={{ x: 0, y: 0 }}
            fallSpeed={3000}
            //autoStart={false}
            //ref={confettiRef}
            fadeOut={false}
          />
        )}

      {/* Wheel Selector Modal */}
      <Modal
        visible={showWheelSelector}
        animationType="slide"
        transparent={true}
        onRequestClose={() => handleModalClose()}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select a Wheel</Text>
              <TouchableOpacity
                onPress={() => setShowWheelSelector(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.wheelsList}>
              {wheels.map((wheel) => (
                <TouchableOpacity
                  key={wheel.id}
                  style={[
                    styles.wheelOption,
                    selectedWheelId === wheel.id && styles.selectedWheelOption,
                  ]}
                  onPress={() => handleSelectWheel(wheel.id)}
                >
                  <View style={styles.wheelOptionContent}>
                    <View style={styles.wheelOptionHeader}>
                      <Ionicons 
                        name="disc" 
                        size={20} 
                        color={selectedWheelId === wheel.id ? '#4CAF50' : '#666'} 
                      />
                      <Text style={[
                        styles.wheelOptionName,
                        selectedWheelId === wheel.id && styles.selectedWheelOptionName,
                      ]}>
                        {wheel.name}
                      </Text>
                      {selectedWheelId === wheel.id && (
                        <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                      )}
                    </View>
                    {wheel.description && (
                      <Text style={styles.wheelOptionDescription} numberOfLines={2}>
                        {wheel.description}
                      </Text>
                    )}
                    <Text style={styles.wheelOptionStats}>
                      {wheel.entries.length} options selected
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <View style={styles.modalActions}>
              <Button
                title="Create New Wheel"
                onPress={handleCreateNewWheel}
                variant="primary"
                icon={<Ionicons name="add-circle" size={16} color="#fff" />}
                style={styles.modalActionButton}
              />
              <Button
                title="Cancel"
                onPress={() => setShowWheelSelector(false)}
                variant="secondary"
                style={styles.modalActionButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

export default spinTheWheel

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d2831'
  },
  wheelSelector: {
    backgroundColor: '#1bb1d6',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginHorizontal: 20
  },
  wheelSelectorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  selectedWheelInfo: {
    flex: 1,
    marginHorizontal: 10
  },
  selectedWheelName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#030000'
  },
  selectedWheelDescription: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Inter-Regular',
    color: '#abec11',
    marginTop: 2
  },
  changeText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#b0f807'
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 10
  },
  header: {
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#deec0e',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#bbbd6e'
  },
  winnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  winnerText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#333',
    marginLeft: 10
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 5
  },
  settingsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 5
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
    marginTop: 0
  },
  infoContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  infoTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#333',
    marginBottom: 15
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#555',
    marginLeft: 10,
    flex: 1
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40
  },
  emptyTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#666',
    textAlign: 'center',
    marginBottom: 30
  },
  emptyButton: {
    paddingHorizontal: 30
  },
  wheelInfo: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  wheelInfoTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#333',
    marginBottom: 15
  },
  wheelInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  wheelInfoText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#555',
    marginLeft: 10,
    flex: 1
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  modalContent: {
    backgroundColor: '#6d656a',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%'
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#deec0e'
  },
  closeButton: {
    padding: 4
  },
  wheelOptionName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#333',
    marginLeft: 10,
    flex: 1
  },
  selectedWheelOptionName: {
    color: '#4CAF50'
  },
  wheelOptionDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginBottom: 8
  },
  wheelOptionStats: {
    fontSize: 11,
    fontFamily: 'Inter-Regular',
    color: '#999'
  },
  modalActions: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  modalActionButton: {
    flex: 1,
    marginHorizontal: 5
  },
   wheelOptionContent: {
    flex: 1
  },
  wheelOptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  wheelsList: {
    maxHeight: 300
  },
  wheelOption: {
    backgroundColor: '#e4d5de',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10
  },
  selectedWheelOption: {
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: '#4CAF50'
  }
})