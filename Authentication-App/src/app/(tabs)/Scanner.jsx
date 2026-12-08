import AsyncStorage from '@react-native-async-storage/async-storage';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Alert, Pressable, Share, StyleSheet, Text, View } from 'react-native';

export default function ScannerScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [scanResult, setScanResult] = useState(null);

    if (!permission) {
        return (
            <View style={styles.center}>
                <Text>Loading camera permission...</Text>
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.center}>
                <Text style={styles.message}>Camera permission is required to scan QR codes.</Text>
                <Pressable style={styles.button} onPress={requestPermission}>
                    <Text style={styles.buttonText}>Grant Permission</Text>
                </Pressable>
            </View>
        );
    }

    const handleBarcodeScanned = async ({ data, type }) => {
        if (scanned) return;
        setScanned(true);

        const record = {
            id: Date.now().toString(),
            content: data,
            type: type || 'qr',
            date: new Date().toLocaleString(),
        };

        const existing = await AsyncStorage.getItem('QR_HISTORY');
        const history = existing ? JSON.parse(existing) : [];
        history.unshift(record);
        await AsyncStorage.setItem('QR_HISTORY', JSON.stringify(history));
        setScanResult(record);
    };

    const handleCopy = async () => {
        if (!scanResult) return;
        await Clipboard.setStringAsync(scanResult.content);
        Alert.alert('Copied', 'QR code content copied to clipboard.');
    };

    const handleShare = async () => {
        if (!scanResult) return;
        await Share.share({
            message: scanResult.content,
        });
    };

    const handleScanAgain = () => {
        setScanned(false);
        setScanResult(null);
    };

    if (scanResult) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Scan Result</Text>

                <View style={styles.card}>
                    <Text style={styles.label}>Content:</Text>
                    <Text>{scanResult.content}</Text>

                    <Text style={styles.label}>Type:</Text>
                    <Text>{scanResult.type}</Text>

                    <Text style={styles.label}>Date & Time:</Text>
                    <Text>{scanResult.date}</Text>
                </View>

                <Pressable style={styles.button} onPress={handleCopy}>
                    <Text style={styles.buttonText}>Copy</Text>
                </Pressable>

                <Pressable style={styles.button} onPress={handleShare}>
                    <Text style={styles.buttonText}>Share</Text>
                </Pressable>

                <Pressable style={styles.scanAgainButton} onPress={handleScanAgain}>
                    <Text style={styles.buttonText}>Scan Again</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View style={styles.cameraContainer}>
            <CameraView
                style={styles.camera}
                facing="back"
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        gap: 12,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        gap: 12,
    },
    cameraContainer: {
        flex: 1,
    },
    camera: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    message: {
        textAlign: 'center',
    },
    card: {
        padding: 15,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        gap: 6,
    },
    label: {
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    scanAgainButton: {
        backgroundColor: '#16A34A',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
