import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native'

import { router } from 'expo-router'
import { useWheelStore } from '../../src/store/WheelStore'
import { Button } from '../../src/components/common/Button'
import { Ionicons } from '@expo/vector-icons'
import { WheelSet } from '../../src/types'
import { SmallButton } from '../../src/components/common/SmallButton'
import { SafeAreaView } from 'react-native-safe-area-context'

const manageWheels = () => {

  const { 
    wheels, 
    selectedWheelId, 
    addWheel, 
    updateWheel, 
    deleteWheel, 
    duplicateWheel,
    selectWheel,
    createDefaultWheels
  } = useWheelStore()
  
  const [newWheelName, setNewWheelName] = useState('')
  const [newWheelDescription, setNewWheelDescription] = useState('')
  const [editingWheel, setEditingWheel] = useState<WheelSet | null>(null)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  
  const handleCreateWheel = () => {
    if (!newWheelName.trim()) {
      Alert.alert('Error', 'Please enter a name for the wheel')
      return
    }
    
    const id = addWheel(newWheelName.trim(), newWheelDescription.trim())
    
    setNewWheelName('')
    setNewWheelDescription('')
    setShowCreateModal(false)
    
    // Navigate to manage entries for the new wheel
    router.push('/manage-options')
  }
  
  const handleEditWheel = () => {
    if (!editingWheel || !editName.trim()) return
    
    updateWheel(editingWheel.id, {
      name: editName.trim(),
      description: editDescription.trim(),
    })
    
    setEditingWheel(null)
    setEditName('')
    setEditDescription('')
    setShowEditModal(false)
  }
  
  const handleDeleteWheel = (wheel: WheelSet) => {
    // if (wheel.isDefault) {
    //   Alert.alert('Cannot Delete', 'Default wheels cannot be deleted')
    //   return
    // }
    
    Alert.alert(
      'Delete Wheel',
      `Are you sure you want to delete "${wheel.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteWheel(wheel.id)
        },
      ]
    )
  }
  
  const handleDuplicateWheel = (wheel: WheelSet) => {
    const newName = `${wheel.name} (Copy)`
    duplicateWheel(wheel.id, newName)
  }
  
  const handleSelectWheel = (wheelId: string) => {
    selectWheel(wheelId)
  }
  
  const handleEditPress = (wheel: WheelSet) => {
    setEditingWheel(wheel)
    setEditName(wheel.name)
    setEditDescription(wheel.description || '')
    setShowEditModal(true)
  }
  
  const handleManageEntries = (wheelId: string) => {
    selectWheel(wheelId)
    router.push('/manage-options')
  }
  
  const handleResetToDefaults = () => {
    Alert.alert(
      'Reset to Defaults',
      'This will replace all your wheels with the default ones. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            createDefaultWheels()
            Alert.alert('Reset Complete', 'All wheels have been reset to defaults')
          }
        },
      ]
    )
  }
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }
  
   return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Manage Wheels</Text>
          <Text style={styles.subtitle}>
            Create and manage different sets of options
          </Text>
        </View>
        
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Ionicons name="disc" size={24} color="#4CAF50" />
            <Text style={styles.statNumber}>{wheels.length}</Text>
            <Text style={styles.statLabel}>Wheels</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="options" size={24} color="#2196F3" />
            <Text style={styles.statNumber}>
              {wheels.reduce((total, wheel) => total + wheel.entries.length, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Options</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="checkmark-circle" size={24} color="#FF9800" />
            <Text style={styles.statNumber}>
              {selectedWheelId ? 'Selected' : 'None'}
            </Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
        </View>
        
        <Button
          title="Create New Wheel"
          onPress={() => setShowCreateModal(true)}
          variant="primary"
          icon={<Ionicons name="add-circle" size={20} color="#fff" />}
          style={styles.createButton}
        />
        
        {wheels.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="disc-outline" size={64} color="#ddd" />
            <Text style={styles.emptyText}>No wheels created yet</Text>
            <Text style={styles.emptySubtext}>
              Create your first wheel to get started
            </Text>
            <Button
              title="Create Default Wheels"
              onPress={createDefaultWheels}
              variant="secondary"
              style={styles.defaultButton}
            />
          </View>
        ) : (
          <View style={styles.wheelsList}>
            {wheels.map((wheel) => (
              <View 
                key={wheel.id} 
                style={[
                  styles.wheelCard,
                  selectedWheelId === wheel.id && styles.selectedWheelCard,
                ]}
              >
                <View style={styles.wheelHeader}>
                  <View style={styles.wheelInfo}>
                    <View style={styles.wheelTitleRow}>
                      <Text style={styles.wheelName} numberOfLines={1}>
                        {wheel.name}
                      </Text>
                      {/* {wheel.isDefault && (
                        <View style={styles.defaultBadge}>
                          <Ionicons name="star" size={12} color="#FFD700" />
                          <Text style={styles.defaultBadgeText}>Default</Text>
                        </View>
                      )} */}
                      {selectedWheelId === wheel.id && (
                        <View style={styles.selectedBadge}>
                          <Ionicons name="checkmark" size={12} color="#fff" />
                          <Text style={styles.selectedBadgeText}>Active</Text>
                        </View>
                      )}
                    </View>
                    {wheel.description ? (
                      <Text style={styles.wheelDescription} numberOfLines={2}>
                        {wheel.description}
                      </Text>
                    ) : null}
                    <View style={styles.wheelMeta}>
                      <Text style={styles.wheelMetaText}>
                        {wheel.entries.length} options
                      </Text>
                      <Text style={styles.wheelMetaText}>•</Text>
                      <Text style={styles.wheelMetaText}>
                        Updated {formatDate(wheel.updatedAt)}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.wheelActions}>
                      <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleEditPress(wheel)}
                    >
                      <Ionicons name="create-outline" size={20} color="#2196F3" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleDuplicateWheel(wheel)}
                    >
                      <Ionicons name="copy-outline" size={20} color="#4CAF50" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleDeleteWheel(wheel)}
                      disabled={wheels.length === 1}
                    >
                      <Ionicons 
                        name="trash-outline" 
                        size={20} 
                        color={wheels.length > 1 ? '#f44336' : '#666'}
                      />
                    </TouchableOpacity>

                  </View>
                </View>
                
                <View style={styles.wheelFooter}>
                  <SmallButton
                    title="Select"
                    onPress={() => handleSelectWheel(wheel.id)}
                    variant={selectedWheelId === wheel.id ? 'primary' : 'secondary'}
                    icon={<Ionicons name="play" size={16} color={selectedWheelId === wheel.id ? '#fff' : '#666'} />}
                    style={styles.footerButton}
                  />
                  <SmallButton
                    title="Manage"
                    onPress={() => handleManageEntries(wheel.id)}
                    variant="secondary"
                    icon={<Ionicons name="options" size={16} color="#2196F3" />}
                    style={styles.footerButton}
                  />
                  <SmallButton
                    title="Spin"
                    onPress={() => {
                      selectWheel(wheel.id)
                      router.replace('/')
                    }}
                    variant="primary"
                    icon={<Ionicons name="disc" size={16} color="#fff" />}
                    style={styles.footerButton}
                  />
                </View>
              </View>
            ))}
          </View>
        )}
        
        {wheels.length > 0 && (
          <View style={styles.actions}>
            <Button
              title="Reset to Default Wheels"
              onPress={handleResetToDefaults}
              variant="danger"
              icon={<Ionicons name="refresh" size={20} color="#fff" />}
              style={styles.resetButton}
            />
          </View>
        )}
      </ScrollView>
      
      {/* Create Wheel Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCreateModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create New Wheel</Text>
              <TouchableOpacity
                onPress={() => setShowCreateModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Wheel Name (e.g., Restaurants)"
              placeholderTextColor="#999"
              value={newWheelName}
              onChangeText={setNewWheelName}
              autoFocus
            />
            
            <TextInput
              style={[styles.modalInput, styles.descriptionInput]}
              placeholder="Description (optional)"
              placeholderTextColor="#999"
              value={newWheelDescription}
              onChangeText={setNewWheelDescription}
              multiline
              numberOfLines={3}
            />
            
            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                onPress={() => setShowCreateModal(false)}
                variant="secondary"
                style={styles.modalButton}
              />
              <Button
                title="Create"
                onPress={handleCreateWheel}
                variant="primary"
                style={styles.modalButton}
                disabled={!newWheelName.trim()}
              />
            </View>
          </View>
        </View>
      </Modal>
      
      {/* Edit Wheel Modal */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Wheel</Text>
              <TouchableOpacity
                onPress={() => setShowEditModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Wheel Name"
              placeholderTextColor="#999"
              value={editName}
              onChangeText={setEditName}
              autoFocus
            />
            
            <TextInput
              style={[styles.modalInput, styles.descriptionInput]}
              placeholder="Description (optional)"
              placeholderTextColor="#999"
              value={editDescription}
              onChangeText={setEditDescription}
              multiline
              numberOfLines={3}
            />
            
            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                onPress={() => setShowEditModal(false)}
                variant="secondary"
                style={styles.modalButton}
              />
              <Button
                title="Save"
                onPress={handleEditWheel}
                variant="primary"
                style={styles.modalButton}
                disabled={!editName.trim()}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}


export default manageWheels

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2d2831'
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 10
  },
  header: {
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#bbfc0b',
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
    backgroundColor: '#e4d5de',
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
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#333',
    marginTop: 8
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginTop: 4
  },
  createButton: {
    marginBottom: 20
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
    textAlign: 'center',
    marginBottom: 20
  },
  defaultButton: {
    paddingHorizontal: 30
  },
  wheelsList: {
    marginBottom: 0
  },
  wheelCard: {
    backgroundColor: '#e4d5de',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  selectedWheelCard: {
    borderWidth: 2,
    borderColor: '#4CAF50'
  },
  wheelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  wheelInfo: {
    flex: 1,
    marginRight: 10
  },
  wheelTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4
  },
  wheelName: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#333',
    marginRight: 8,
    flex: 1
  },
  defaultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9C4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 6
  },
  defaultBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
    color: '#F57C00',
    marginLeft: 2
  },
  selectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10
  },
  selectedBadgeText: {
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
    color: '#fff',
    marginLeft: 2
  },
  wheelDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginBottom: 4
  },
  wheelMeta: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  wheelMetaText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#999',
    marginRight: 6
  },
  wheelActions: {
    flexDirection: 'row'
  },
  actionButton: {
    padding: 6,
    marginLeft: 4
  },
  wheelFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  footerButton: {
    flex: 1,
    marginHorizontal: 2,
    paddingVertical: 4
  },
  actions: {
    marginTop: 10
  },
  resetButton: {
    marginBottom: 10
  },
  backButton: {
    marginBottom: 10
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginBottom: 150
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 400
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
    color: '#333'
  },
  closeButton: {
    padding: 4
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginBottom: 12
  },
  descriptionInput: {
    minHeight: 80,
    textAlignVertical: 'top'
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 5
  }
})