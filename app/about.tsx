import React, { useRef, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
  Easing,
} from 'react-native'
import Constants from 'expo-constants'
import { router, Stack } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'

const SUPPORT_EMAIL = 'chopuk@gmail.com' // Replace with your email

export default function AboutScreen() {
  const pulseAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.03,
          duration: 1000,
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

      {/* Main container that fills the screen */}
      <View style={styles.mainContainer}>
        {/* Fixed top section: pulsing card */} 
        <View style={styles.topFixed}>       
          <Animated.View style={[styles.pulseCard, { transform: [{ scale: pulseAnim }] }]}>
            <LinearGradient
                colors={['#a48c4a','#a049a3','#109965']}
                style={[StyleSheet.absoluteFill, {borderRadius: 13}]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />
            <Text style={styles.appName}>{appName}</Text>
            <Text style={styles.appVersion}>Version {appVersion}</Text>
            {buildNumber !== 'N/A' && (
              <Text style={styles.buildNumber}>Build {buildNumber}</Text>
            )}
          </Animated.View>
        </View>

        {/* Scrollable middle section: feedback and other content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >

          {/* App philosophy section */}
          <View style={styles.section}>
            <LinearGradient
                colors={['#a48c4a','#a049a3','#499ba3']}
                style={[StyleSheet.absoluteFill, {borderRadius: 13}]}
            />
            <Text style={styles.thanksText}>
              This app is TOTALLY FREE with
            </Text>
            <Text style={styles.thanksText}>
              NO RESTRICTIONS
            </Text>
            <Text style={styles.feedbackPrompt}>
              There are many similar apps out there but they either need immediate payment or are severely restricted in features until you part with your cash. I therefore decided to create my own and share it with the Android community (yes, sorry, no Apple version). I had help from Deepseek AI and Google Gemini for which I am truly grateful.
            </Text>
          </View>

          {/* Features section */}
          <View style={styles.featuresContainer}>
            <LinearGradient
                colors={['#a48c4a','#a049a3','#499ba3']}
                style={[StyleSheet.absoluteFill, {borderRadius: 13}]}
            />
            <Text style={styles.featuresTitle}>Features</Text>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Customisable wheel options</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Support for multiple wheels</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Click the wheel to change colours</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Smooth animations</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Real-time top entry tracking</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Entertaining sound effects</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Ability to speak the result</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Customisable spin duration</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Customisable number of rotations</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Horizontal or vertical lettering</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Customisable font size</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Result pop-up box</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#206e22" />
              <Text style={styles.featureText}>Ability to turn features on and off</Text>
            </View>
          </View>

          {/* Feedback section */}
          <View style={styles.section}>
            <LinearGradient
                colors={['#a48c4a','#a049a3','#499ba3']}
                style={[StyleSheet.absoluteFill, {borderRadius: 13}]}
            />
            <Text style={styles.thanksText}>
              Thank you for using {appName}! I hope you are enjoying the experience.
            </Text>
            <Text style={styles.feedbackPrompt}>
              If you encounter any issues or have suggestions for improvement, please contact me below:
            </Text>
            <TouchableOpacity onPress={handleEmailPress} style={styles.emailButton}>
              <Text style={styles.emailText}>{SUPPORT_EMAIL}</Text>
            </TouchableOpacity>
          </View>

            <View style={styles.footerLeft}>
              <Text style={styles.footerText}>Developed with ❤️ by Robert Harris</Text>
              <Text style={styles.footerText}>© {new Date().getFullYear()} RN Solutions UK</Text>
            </View>

        </ScrollView>

        {/* Navigation Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.replace('/')}
            //onPress={() => router.replace('/spin-wheel')}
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
        
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2d2831',
    height: '90%'
  },
  mainContainer: {
    flex: 1 // Takes all available space
  },
  topFixed: {
    paddingTop: 20,
    paddingHorizontal: 20,
    backgroundColor: '#2d2831',// Same as background to avoid visual break
  },
  pulseCard: {
    backgroundColor: '#84cae6',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    width: '100%'
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  appVersion: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e7e40c'
  },
  buildNumber: {
    fontSize: 14,
    color: '#999',
    marginTop: 4
  },
  scrollView: {
    flex: 1 // Takes remaining space between fixed top and bottom
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,   // Extra space after fixed card
    paddingBottom: 20 // Space before footer
  },
  section: {
    backgroundColor: '#7ab9d1',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 7
  },
  thanksText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
    lineHeight: 22,
    textAlign: 'center'
  },
  feedbackPrompt: {
    fontSize: 15,
    color: '#fcf7f7',
    marginBottom: 16,
    textAlign: 'center'
  },
  emailButton: {
    backgroundColor: '#ccd1d4',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignSelf: 'center'
  },
  emailText: {
    fontSize: 16,
    color: '#1976d2',
    fontWeight: '500'
  },
  footer: {
    position: 'absolute',
    bottom: -88,
    left: 0,
    right: 0,
    backgroundColor: '#2d2831',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#bddb0e',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  footerText: {
    fontSize: 14,
    color: '#6f6db9',
    marginBottom: 4
  },
  footerLeft: {
  },
  buttonGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6f94c4',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backButton: {
   marginLeft:5
  },
  backButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600'
  },
  actionButton: {
    flex: 1,
    marginLeft: 15,
    marginTop: 0
  },
  featuresContainer: {
    width: '100%',
    backgroundColor: '#7ab9d1',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 7,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    fontSize: 14,
    fontWeight: '400',

    color: '#fcf7f7',
    marginLeft: 10,
    flex: 1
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