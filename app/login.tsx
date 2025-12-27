import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Button, HelperText, Surface, Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../src/contexts/AuthContext';

export default function LoginScreen() {
  const [username, setUsername] = useState('guard');
  const [pin, setPin] = useState('1234');
  const [error, setError] = useState('');
  const { signIn, isLoading } = useAuth();

  const handleLogin = async () => {
    try {
      setError('');
      await signIn(username, pin);
    } catch (err) {
      setError('Invalid username or PIN');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.contentContainer}>
            <View style={styles.headerContainer}>
                <Image 
                    source={{ uri: 'https://img.icons8.com/color/96/security-checked.png' }} 
                    style={styles.logo} 
                />
                <Text variant="displaySmall" style={styles.title}>Gatepass Guard</Text>
                <Text variant="bodyLarge" style={styles.subtitle}>Secure Access Management</Text>
            </View>

            <Surface style={styles.card} elevation={1}>
                <Text variant="titleMedium" style={styles.cardTitle}>Sign in to start shift</Text>
                
                <TextInput
                    label="Username"
                    value={username}
                    onChangeText={setUsername}
                    mode="outlined"
                    style={styles.input}
                    autoCapitalize="none"
                    left={<TextInput.Icon icon="account" color="#64748B" />}
                />

                <TextInput
                    label="PIN Code"
                    value={pin}
                    onChangeText={setPin}
                    mode="outlined"
                    keyboardType="number-pad"
                    secureTextEntry
                    style={styles.input}
                    left={<TextInput.Icon icon="dialpad" color="#64748B" />}
                />

                {error ? <HelperText type="error" visible={!!error} style={styles.errorText}>{error}</HelperText> : null}

                <Button 
                    mode="contained" 
                    onPress={handleLogin} 
                    loading={isLoading} 
                    style={styles.button}
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                >
                    Start Shift
                </Button>
            </Surface>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F3', // Subtle orange-tinted background
  },
  keyboardView: {
    flex: 1,
  },
  contentContainer: {
      flex: 1,
      justifyContent: 'center',
      padding: 24,
  },
  headerContainer: {
      alignItems: 'center',
      marginBottom: 40,
  },
  logo: {
      width: 80,
      height: 80,
      marginBottom: 16,
  },
  title: {
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  subtitle: {
    color: '#64748B',
    fontWeight: '500',
  },
  card: {
    padding: 32,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFE5D9',
  },
  cardTitle: {
      textAlign: 'center',
      marginBottom: 24,
      color: '#334155',
      fontWeight: '600',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  errorText: {
      marginBottom: 8,
      textAlign: 'center',
  },
  button: {
    marginTop: 16,
    borderRadius: 12,
  },
  buttonContent: {
    height: 56,
  },
  buttonLabel: {
      fontSize: 16,
      fontWeight: 'bold',
  }
});
