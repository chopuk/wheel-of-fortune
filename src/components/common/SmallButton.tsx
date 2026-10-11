import React from 'react'
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View
} from 'react-native'

interface ButtonProps {
  title: string
  onPress: () => void
  style?: ViewStyle
  textStyle?: TextStyle
  disabled?: boolean
  loading?: boolean
  variant?: 'primary' | 'secondary' | 'danger' | 'outline'
  icon?: React.ReactNode
}

export const SmallButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  loading = false,
  variant = 'primary',
  icon
}) => {
  const getButtonStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryButton
      case 'danger':
        return styles.dangerButton
      case 'outline':
        return styles.outlineButton
      case 'primary':
      default:
        return styles.primaryButton
    }
  }

  const getTextStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryText
      case 'danger':
        return styles.dangerText
      case 'outline':
        return styles.outlineText
      case 'primary':
      default:
        return styles.primaryText
    }
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        getButtonStyle(),
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <View style={styles.buttonContent}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconContainer: {
    marginRight: 8
  },
  primaryButton: {
    backgroundColor: '#4CAF50'
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#2196F3'
  },
  dangerButton: {
    backgroundColor: '#f44336'
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#666'
  },
  primaryText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold'
  },
  secondaryText: {
    color: '#2196F3',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold'
  },
  dangerText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold'
  },
  outlineText: {
    color: '#666',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold'
  },
  disabled: {
    opacity: 0.5
  },
})