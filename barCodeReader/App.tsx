import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera'
import { useState } from 'react';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState<boolean>(false)
  const [barcode, setBarcode] = useState<string | null>(null)

  const handleBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    setScanned(true)
    setBarcode(data)
  }

  const scanAgain = () => {
    setScanned(false)
    setBarcode(null)
  }

  if (!permission) {
    return <View />
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>We need your permission to show the camera</Text>
        <Button title="Grant permission" onPress={requestPermission} />
        <StatusBar style="auto" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />
      {barcode && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Barcode: {barcode}</Text>
          <Button title="SCAN AGAIN" onPress={scanAgain} />
        </View>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  camera: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  text:  {
    margin: 16,
    fontSize: 24
  },
  resultBox: {
    position: 'absolute',
    bottom: 64,
    alignItems: 'center',
    backgroundColor: '#070707',
    padding: 20,
    borderRadius: 12
  },
  resultText: {
    marginBottom: 12,
    fontSize: 24,
    color: 'white'
  }
});
