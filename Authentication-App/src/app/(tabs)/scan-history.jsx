import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ScanHistoryScreen() {
    const [history, setHistory] = useState([]);

    const loadHistory = async () => {
        const data = await AsyncStorage.getItem('QR_HISTORY');
        setHistory(data ? JSON.parse(data) : []);
    };

    useFocusEffect(
        useCallback(() => {
            loadHistory();
        }, [])
    );

    const handleDelete = async (id) => {
        const updated = history.filter((item) => item.id !== id);
        await AsyncStorage.setItem('QR_HISTORY', JSON.stringify(updated));
        setHistory(updated);
    };

    const handleClearAll = async () => {
        await AsyncStorage.removeItem('QR_HISTORY');
        setHistory([]);
    };

    if (history.length === 0) {
        return (
            <View style={styles.center}>
                <Text>No scan history found.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Scan History</Text>
                <Pressable style={styles.clearButton} onPress={handleClearAll}>
                    <Text style={styles.buttonText}>Clear All</Text>
                </Pressable>
            </View>

            <FlatList
                data={history}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Pressable
                            style={styles.info}
                            onPress={() =>
                                router.push({
                                    pathname: '/scan-details',
                                    params: {
                                        content: item.content,
                                        type: item.type,
                                        date: item.date,
                                    },
                                })
                            }
                        >
                            <Text style={styles.content} numberOfLines={1}>
                                {item.content}
                            </Text>
                            <Text style={styles.date}>{item.date}</Text>
                        </Pressable>

                        <Pressable style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
                            <Text style={styles.buttonText}>Delete</Text>
                        </Pressable>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 50,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    list: {
        gap: 10,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        gap: 10,
    },
    info: {
        flex: 1,
    },
    content: {
        fontWeight: 'bold',
    },
    date: {
        color: '#666',
        fontSize: 12,
        marginTop: 4,
    },
    clearButton: {
        backgroundColor: 'red',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
    },
    deleteButton: {
        backgroundColor: 'red',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
