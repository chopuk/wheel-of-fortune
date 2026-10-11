import React, { RefObject, useEffect, useRef, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
  TouchableOpacity,
} from 'react-native'
import { router } from 'expo-router'
import { useWheelStore } from '../../src/store/WheelStore'
import { Button } from '../../src/components/common/Button'
import { Ionicons } from '@expo/vector-icons'
import { WheelEntry } from '../../src/types'
import { generateRandomColor } from '../../src/utils/colors'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SmallButton } from '../../src/components/common/SmallButton'

const manageEntries = () => {

   const scrollViewRef = useRef<ScrollView>(null)

  const { 
    getSelectedWheel,
    addEntry, 
    removeEntry, 
    updateEntry, 
    updateEntryColor,
    clearEntries
  } = useWheelStore()
  
  const [newEntry, setNewEntry] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editText, setEditText] = useState('')
  const [dynamicMargin, setDynamicMargin] = useState(0)

  const selectedWheel = getSelectedWheel()

  // If no wheel is selected, redirect to wheel selection
  useEffect(() => {
    if (!selectedWheel) {
      Alert.alert('No Wheel Selected', 'Please select a wheel first', [
        { 
          text: 'OK', 
          onPress: () => router.push('/manage-wheels') 
        }
      ]);
    }
  }, [selectedWheel])

   if (!selectedWheel) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#ff9800" />
          <Text style={styles.loadingText}>No wheel selected</Text>
          <Button
            title="Select a Wheel"
            onPress={() => router.push('/manage-wheels')}
            variant="primary"
            style={styles.loadingButton}
          />
        </View>
      </View>
    )
  }
  
  const handleAddEntry = () => {
    if (!newEntry.trim()) {
      Alert.alert('Error', 'Please enter an option name')
      return
    }
    
    if (selectedWheel.entries.length >= 12) {
      Alert.alert('Maximum reached', 'Maximum 12 options allowed')
      return
    }
    
    addEntry(newEntry.trim())
    setNewEntry('')
  }
  
  const handleRemoveEntry = (id: string) => {
    if (selectedWheel.entries.length <= 2) {
      Alert.alert('Minimum reached', 'Need at least 2 options')
      return
    }
    
    Alert.alert(
      'Delete Option',
      'Are you sure you want to delete this option?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => removeEntry(id)
        }
      ]
    )
  }
  
  const startEdit = (entry: WheelEntry) => {
    setEditingId(entry.id)
    setEditText(entry.label)
    setDynamicMargin(100)
  }
  
  const saveEdit = () => {
    if (editingId && editText.trim()) {
      updateEntry(editingId, editText.trim())
    }
    setEditingId(null)
    setEditText('')
    setDynamicMargin(0)
    scrollToTop()
  }
  
  const cancelEdit = () => {
    setEditingId(null)
    setEditText('')
    setDynamicMargin(0)
    scrollToTop()
  }
  
  const handleRandomizeColor = (id: string) => {
    updateEntryColor(id, generateRandomColor())
  }
  
  const handleClearAll = () => {
    Alert.alert(
      'Clear All Options',
      'Are you sure you want to remove all options?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: () => clearEntries()
        }
      ]
    )
  }
  
  const handleGoToSpin = () => {
    if (selectedWheel.entries.length < 2) {
      Alert.alert('Not Enough Options', 'Add at least 2 options to spin')
      return
    }
    router.replace('/')
  }

   const handleSelectDifferentWheel = () => {
    router.push('/manage-wheels') 
  }

   const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true })
    }
  }

 return (
    <SafeAreaView style={styles.container}>
      
        {/* Current Wheel Header */}
        <TouchableOpacity
          style={styles.currentWheelHeader}
          onPress={handleSelectDifferentWheel}
        >
          <View style={styles.currentWheelInfo}>
            <View style={styles.currentWheelText}>
              <Text style={styles.currentWheelName}>{selectedWheel.name}</Text>
              <Text style={styles.currentWheelDescription}>
                {selectedWheel.description || 'Manage options for this wheel'}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#f3f7ed" />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Manage Options</Text>
          <Text style={styles.subtitle}>
            Add, edit, or remove wheel options
          </Text>
        </View>
        
      <ScrollView 
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}>
        <View style={styles.addContainer}>
          <TextInput
            style={styles.addInput}
            value={newEntry}
            onChangeText={setNewEntry}
            placeholder={ selectedWheel.entries.length < 12 ? 'Enter new option...' : 'Maximum options reached!'}
            editable={selectedWheel.entries.length < 12}
            placeholderTextColor="#999"
            onSubmitEditing={handleAddEntry}
          />
          <TouchableOpacity
            style={[styles.addButton,{ backgroundColor: selectedWheel.entries.length< 12 ? 'green' : 'grey'}]}
            onPress={handleAddEntry}
            disabled={!newEntry.trim() || selectedWheel.entries.length >= 12}
          >
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        
        {selectedWheel.entries.length=== 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="list-outline" size={64} color="#ddd" />
            <Text style={styles.emptyText}>No options added yet</Text>
            <Text style={styles.emptySubtext}>
              Add your first option above to get started
            </Text>
          </View>
        ) : (
          <View style={styles.entriesContainer}>
            {selectedWheel.entries.map((entry) => (
              <View key={entry.id} style={styles.entryItem}>
                <View style={styles.entryLeft}>
                  <TouchableOpacity
                    style={[styles.colorCircle, { backgroundColor: entry.color }]}
                    onPress={() => handleRandomizeColor(entry.id)}
                  >
                    <Ionicons name="shuffle" size={16} color="#fff" />
                  </TouchableOpacity>
                  
                  {editingId === entry.id ? (
                    <TextInput
                      style={styles.editInput}
                      value={editText}
                      onChangeText={setEditText}
                      autoFocus
                      onSubmitEditing={saveEdit}
                    />
                  ) : (
                    <Text style={styles.entryText} numberOfLines={1}>
                      {entry.label}
                    </Text>
                  )}
                </View>
                
                <View style={styles.entryActions}>
                  {editingId === entry.id ? (
                    <>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={saveEdit}
                      >
                        <Ionicons name="checkmark" size={20} color="#4CAF50" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={cancelEdit}
                      >
                        <Ionicons name="close" size={20} color="#f44336" />
                      </TouchableOpacity>
                    </>
                  ) : (
                    <>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => startEdit(entry)}
                      >
                        <Ionicons name="create-outline" size={20} color="#2196F3" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleRemoveEntry(entry.id)}
                      >
                        <Ionicons name="trash-outline" size={20} color="#f44336" />
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
        </ScrollView>

        {selectedWheel.entries.length > 0 && (
          <>
            <View style={{marginTop: 0, marginBottom: dynamicMargin}}>
              <Button
                  title="Clear All Options"
                  onPress={handleClearAll}
                  variant="danger"
                  icon={<Ionicons name="trash" size={20} color="#fff" />}
                  style={styles.fullWidthButton}
              />
            </View>
          </>
        )}  
      
    </SafeAreaView>
  )
}

export default manageEntries

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d2831'
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40
  },
  currentWheelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1bb1d6',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    marginTop:20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginHorizontal: 20
  },
  currentWheelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  currentWheelText: {
    marginLeft: 10,
    flex: 1
  },
  currentWheelName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333'
  },
  currentWheelDescription: {
    fontSize: 12,
    fontWeight: '400',
    color: '#abec11',
    marginTop: 2
  },
  header: {
    alignItems: 'center',
    marginBottom: 5
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#abec11',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#aebe64',
    textAlign: 'center'
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  statItem: {
    flex: 1,
    alignItems: 'center'
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#333'
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginTop: 4
  },
  statDivider: {
    width: 1,
    backgroundColor: '#eee'
  },
  addContainer: {
    flexDirection: 'row',
    marginBottom: 10
  },
  addInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginRight: 10
  },
  addButton: {
    width: 50,
    height: 50,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.9
  },
  entriesContainer: {
    backgroundColor: '#e4d5de',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  entryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  entryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  colorCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  entryText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#333',
    flex: 1
  },
  editInput: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#333',
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    paddingVertical: 4
  },
  entryActions: {
    flexDirection: 'row'
  },
  actionButton: {
    padding: 8,
    marginLeft: 8
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#666',
    marginTop: 16,
    marginBottom: 8
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#999',
    textAlign: 'center'
  },
  actionsContainer: {
    marginTop: 10,
    paddingHorizontal: 15
  },
  fullWidthButton: {
    marginTop: 0,
    marginHorizontal: 20
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40
  },
  loadingText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#333',
    marginTop: 20,
    marginBottom: 20
  },
  loadingButton: {
    paddingHorizontal: 30
  }
})