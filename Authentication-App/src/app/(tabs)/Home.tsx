import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    const [totalScans, setTotalScans] = useState(0);
    const [lastScan, setLastScan] = useState<{
        content: string;
        type: string;
        date: string;
    } | null>(null);

    useFocusEffect(
        useCallback(() => {
            const loadStats = async () => {
                const data = await AsyncStorage.getItem('QR_HISTORY');
                const history = data ? JSON.parse(data) : [];
                setTotalScans(history.length);
                setLastScan(history.length > 0 ? history[0] : null);
            };
            loadStats();
        }, [])
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to Home Screen</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Total Scanned QR Codes: {totalScans}</Text>
                <Text style={styles.label}>Last Scanned QR Code:</Text>
                {lastScan ? (
                    <View>
                        <Text>Content: {lastScan.content}</Text>
                        <Text>Type: {lastScan.type}</Text>
                        <Text>Date: {lastScan.date}</Text>
                    </View>
                ) : (
                    <Text>No QR codes scanned yet.</Text>
                )}
            </View>

            <Pressable style={styles.button} onPress={() => router.push('/Scanner')}>
                <Text style={styles.buttonText}>QR Scanner</Text>
            </Pressable>

            <Pressable style={styles.button} onPress={() => router.push('/scan-history')}>
                <Text style={styles.buttonText}>Scan History</Text>
            </Pressable>

            <Pressable style={styles.logoutButton} onPress={() => router.replace('/Login')}>
                <Text style={styles.buttonText}>Logout</Text>
            </Pressable>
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
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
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
    logoutButton: {
        backgroundColor: 'red',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
