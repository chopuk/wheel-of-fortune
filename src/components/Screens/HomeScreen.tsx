import { Ionicons } from '@expo/vector-icons'
import { Link } from 'expo-router'
import React from 'react'
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native'
import { useWheelStore } from '../../store/WheelStore'

const HomeScreen = () => {

  const { entries } = useWheelStore()

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>🎡 Spin the Wheel 🎡</Text>
          <Text style={styles.subtitle}>A fun and interactive wheel spinner</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="options-outline" size={32} color="#4CAF50" />
            <Text style={styles.statNumber}>{entries.length}</Text>
            <Text style={styles.statLabel}>Options</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="color-palette-outline" size={32} color="#2196F3" />
            <Text style={styles.statNumber}>{entries.length}</Text>
            <Text style={styles.statLabel}>Colors</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="refresh-outline" size={32} color="#FF9800" />
            <Text style={styles.statNumber}>∞</Text>
            <Text style={styles.statLabel}>Spins</Text>
          </View>
        </View>

        <Link href="/spin-wheel" asChild>
          <TouchableOpacity style={styles.primaryButton}>
            <Ionicons name="play-circle" size={28} color="#fff" />
            <Text style={styles.primaryButtonText}>Spin the Wheel</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/manage-entries" asChild>
          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons name="settings-outline" size={24} color="#4CAF50" />
            <Text style={styles.secondaryButtonText}>Manage Options</Text>
          </TouchableOpacity>
        </Link>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Features</Text>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Random color generation</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Real-time top entry tracking</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Entertaining sound effects</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.featureText}>Smooth animations</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
    
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  scrollContent: {
    padding: 20
  },
  header: {
    alignItems: 'center',
    marginBottom: 30
  },
  title: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#666',
    textAlign: 'center'
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  statNumber: {
    fontSize: 24,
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
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 10
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
    marginBottom: 30
  },
  secondaryButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 10
  },
  featuresContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  featuresTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#333',
    marginBottom: 15
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  featureText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#555',
    marginLeft: 10,
    flex: 1
  },
})

export default HomeScreen