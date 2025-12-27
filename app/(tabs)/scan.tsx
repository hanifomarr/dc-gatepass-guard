import { useIsFocused } from '@react-navigation/native';
import { Camera, CameraView } from "expo-camera";
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, IconButton, Surface, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../../src/services/api/MockApi';

export default function ScanScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [scanResult, setScanResult] = useState<{success: boolean, message: string} | null>(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    const getBarCodeScannerPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    };

    getBarCodeScannerPermissions();
  }, []);

  const handleBarCodeScanned = async ({ type, data }: { type: string, data: string }) => {
    setScanned(true);
    try {
        // Vibrate or sound here
        const response = await api.scanQrCode(data);
        setScanResult({
            success: response.success,
            message: response.message
        });
    } catch (e) {
        setScanResult({
            success: false,
            message: "Error processing code"
        });
    }
  };

  const resetScan = () => {
      setScanned(false);
      setScanResult(null);
  }

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Requesting for camera permission</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No access to camera</Text></View>;
  }

  return (
    <SafeAreaView style={styles.container}>
      {isFocused && (
          <CameraView
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{
              barcodeTypes: ["qr"],
            }}
            style={StyleSheet.absoluteFillObject}
          />
      )}
      
      <View style={styles.overlay}>
        {!scanned && (
            <View style={styles.scanFrame}>
                <Text style={styles.scanText}>Align QR code within frame</Text>
            </View>
        )}

        {scanned && scanResult && (
            <Surface style={styles.resultCard} elevation={4}>
                <View style={{ alignItems: 'center' }}>
                    <IconButton 
                        icon={scanResult.success ? "check-circle" : "close-circle"} 
                        size={60} 
                        iconColor={scanResult.success ? "#FF6B2C" : "#f44336"}
                    />
                    <Text variant="titleMedium" style={{ textAlign: 'center', marginBottom: 10 }}>
                        {scanResult.message}
                    </Text>
                    <Button mode="contained" onPress={resetScan} style={{ width: '100%' }}>
                        Scan Again
                    </Button>
                </View>
            </Surface>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  scanFrame: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: '#FF6B2C',
    borderRadius: 20,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 10,
    backgroundColor: 'rgba(255, 107, 44, 0.1)',
  },
  scanText: {
      color: 'white',
      fontWeight: 'bold',
  },
  resultCard: {
      padding: 24,
      borderRadius: 16,
      width: '90%',
      backgroundColor: 'white',
      alignItems: 'center',
  }
});
