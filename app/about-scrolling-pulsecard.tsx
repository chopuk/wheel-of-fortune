import React, { useRef, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
  Easing,
} from 'react-native'
import Constants from 'expo-constants'
import { Stack } from 'expo-router'

const SUPPORT_EMAIL = 'support@yourapp.com' // Replace with your email

export default function AboutScreen() {
  const pulseAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start()
  }, [pulseAnim])

  const appName = Constants.expoConfig?.name || 'MyApp'
  const appVersion = Constants.expoConfig?.version || '1.0.0'
  const buildNumber = Constants.expoConfig?.ios?.buildNumber || Constants.expoConfig?.android?.versionCode || 'N/A'

  const handleEmailPress = () => {
    const subject = encodeURIComponent('Feedback about ' + appName)
    const body = encodeURIComponent('Please describe your issue or suggestion here:')
    Linking.openURL(`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`)
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: 'About' }} />
      
      {/* Main container that fills the screen */}
      <View style={styles.mainContainer}>
        {/* Scrollable content */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Pulsing card */}
          <Animated.View style={[styles.pulseCard, { transform: [{ scale: pulseAnim }] }]}>
            <Text style={styles.appName}>{appName}</Text>
            <Text style={styles.appVersion}>Version {appVersion}</Text>
            {buildNumber !== 'N/A' && (
              <Text style={styles.buildNumber}>Build {buildNumber}</Text>
            )}
          </Animated.View>

          {/* Feedback section */}
          <View style={styles.section}>
            <Text style={styles.thanksText}>
              Thank you for using {appName}! We hope you're enjoying the experience.
            </Text>
            <Text style={styles.feedbackPrompt}>
              If you encounter any issues or have suggestions for improvement, please let us know:
            </Text>
            <TouchableOpacity onPress={handleEmailPress} style={styles.emailButton}>
              <Text style={styles.emailText}>{SUPPORT_EMAIL}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.section}>
            <Text style={styles.thanksText}>
              Thank you for using {appName}! We hope you're enjoying the experience.
            </Text>
            <Text style={styles.feedbackPrompt}>
              If you encounter any issues or have suggestions for improvement, please let us know:
            </Text>
            <TouchableOpacity onPress={handleEmailPress} style={styles.emailButton}>
              <Text style={styles.emailText}>{SUPPORT_EMAIL}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.section}>
            <Text style={styles.thanksText}>
              Thank you for using {appName}! We hope you're enjoying the experience.
            </Text>
            <Text style={styles.feedbackPrompt}>
              If you encounter any issues or have suggestions for improvement, please let us know:
            </Text>
            <TouchableOpacity onPress={handleEmailPress} style={styles.emailButton}>
              <Text style={styles.emailText}>{SUPPORT_EMAIL}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.section}>
            <Text style={styles.thanksText}>
              Thank you for using {appName}! We hope you're enjoying the experience.
            </Text>
            <Text style={styles.feedbackPrompt}>
              If you encounter any issues or have suggestions for improvement, please let us know:
            </Text>
            <TouchableOpacity onPress={handleEmailPress} style={styles.emailButton}>
              <Text style={styles.emailText}>{SUPPORT_EMAIL}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Fixed footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Developed with ❤️ by Robert Harris</Text>
          <Text style={styles.footerText}>© {new Date().getFullYear()} RN Solutions</Text>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  mainContainer: {
    flex: 1, // Takes all available space
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  pulseCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 30,
    width: '100%',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  appVersion: {
    fontSize: 18,
    color: '#666',
  },
  buildNumber: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  thanksText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
    lineHeight: 22,
    textAlign: 'center',
  },
  feedbackPrompt: {
    fontSize: 15,
    color: '#555',
    marginBottom: 16,
    textAlign: 'center',
  },
  emailButton: {
    backgroundColor: '#e3f2fd',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignSelf: 'center',
  },
  emailText: {
    fontSize: 16,
    color: '#1976d2',
    fontWeight: '500',
  },
  footer: {
    paddingVertical: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#f5f5f5', // Matches container background
    marginBottom: 30
  },
  footerText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  }
})