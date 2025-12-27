import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, RadioButton, Text, TextInput, Title } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../../src/services/api/MockApi';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [unit, setUnit] = useState('');
  const [type, setType] = useState('GUEST');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !vehicle || !unit) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await api.manualCheckIn({
        name,
        mobileNumber: phone,
        vehiclePlate: vehicle,
        targetUnit: unit,
        visitorType: type as any,
      });

      if (response.success) {
        Alert.alert('Success', 'Visitor registered and checked in successfully', [
            { text: 'OK', onPress: () => {
                resetForm();
                router.push('/(tabs)');
            }}
        ]);
      } else {
        Alert.alert('Error', response.message);
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to register visitor');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
      setName('');
      setPhone('');
      setVehicle('');
      setUnit('');
      setType('GUEST');
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Title style={styles.title}>Manual Registration</Title>
        
        <TextInput
          label="Visitor Name *"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Mobile Number"
          value={phone}
          onChangeText={setPhone}
          mode="outlined"
          keyboardType="phone-pad"
          style={styles.input}
        />
        <TextInput
          label="Vehicle Plate Number *"
          value={vehicle}
          onChangeText={setVehicle}
          mode="outlined"
          style={styles.input}
          autoCapitalize="characters"
        />
        <TextInput
          label="Target Unit *"
          value={unit}
          onChangeText={setUnit}
          mode="outlined"
          style={styles.input}
          placeholder="e.g. A-10-2"
        />

        <View style={styles.radioGroup}>
            <Text variant="bodyLarge">Visitor Type</Text>
            <RadioButton.Group onValueChange={value => setType(value)} value={type}>
                <View style={styles.radioItem}>
                    <RadioButton value="GUEST" />
                    <Text>Guest</Text>
                </View>
                <View style={styles.radioItem}>
                    <RadioButton value="DELIVERY" />
                    <Text>Delivery</Text>
                </View>
                <View style={styles.radioItem}>
                    <RadioButton value="CONTRACTOR" />
                    <Text>Contractor</Text>
                </View>
            </RadioButton.Group>
        </View>

        <Button 
            mode="contained" 
            onPress={handleRegister} 
            loading={loading}
            style={styles.button}
        >
            Check In Visitor
        </Button>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F3',
  },
  content: {
    padding: 20,
  },
  title: {
    marginBottom: 20,
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  radioGroup: {
    marginVertical: 10,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    marginTop: 20,
    paddingVertical: 6,
  }
});
