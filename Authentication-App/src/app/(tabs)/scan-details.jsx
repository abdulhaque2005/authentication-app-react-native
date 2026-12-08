import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, Share, StyleSheet, Text, View } from 'react-native';

export default function ScanDetailsScreen() {
    const { content, type, date } = useLocalSearchParams();

    const handleCopy = async () => {
        if (!content) return;
        await Clipboard.setStringAsync(String(content));
        Alert.alert('Copied', 'QR code content copied to clipboard.');
    };

    const handleShare = async () => {
        if (!content) return;
        await Share.share({
            message: String(content),
        });
    };

    if (!content) {
        return (
            <View style={styles.center}>
                <Text>No scan details selected.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Scan Details</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Content:</Text>
                <Text>{content}</Text>

                <Text style={styles.label}>Type:</Text>
                <Text>{type}</Text>

                <Text style={styles.label}>Date & Time:</Text>
                <Text>{date}</Text>
            </View>

            <Pressable style={styles.button} onPress={handleCopy}>
                <Text style={styles.buttonText}>Copy</Text>
            </Pressable>

            <Pressable style={styles.button} onPress={handleShare}>
                <Text style={styles.buttonText}>Share</Text>
            </Pressable>

            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <Text style={styles.buttonText}>Back</Text>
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
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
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
    backButton: {
        backgroundColor: '#555',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
