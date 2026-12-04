import { router } from 'expo-router';
import { View, Text, Pressable } from 'react-native';

export default function HomeScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Welcome to Home Screen</Text>
            <Pressable style={{ backgroundColor: "red" }} onPress={() => router.replace("/Login")} >
                <Text style={{ color: "white" }}>
                    Logout
                </Text>
            </Pressable>
        </View>
    );
}