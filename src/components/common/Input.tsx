import React from 'react'
import {
  TextInput,
  StyleSheet,
  TextInputProps,
  View,
  Text
} from 'react-native'

interface InputProps extends TextInputProps {
  label?: string
  error?: string
  containerStyle?: any
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  style,
  ...props
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[styles.input, error && styles.inputError, style]}
        placeholderTextColor="#999"
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff'
  },
  inputError: {
    borderColor: '#dc3545'
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 4
  },
})