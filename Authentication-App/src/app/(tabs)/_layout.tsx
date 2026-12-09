import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#2563EB',
                tabBarInactiveTintColor: '#999',
                tabBarStyle: {
                    height: 65,
                    paddingBottom: 0,
                    paddingTop: 0,
                },
            }}
        >
            <Tabs.Screen
                name="Home"
                options={{
                    title: 'Home',
                }}
            />



            <Tabs.Screen
                name='Scanner'
                options={{ title: 'QR' }}

            />
            <Tabs.Screen name='scan-details' options={{ title: 'Details' }} />
            <Tabs.Screen name='scan-history' options={{ title: 'History' }} />
            <Tabs.Screen name='contacts' options={{ title: "Contact" }} />
            <Tabs.Screen name='location' options={{ title: "Location" }} />



        </Tabs>
    );
}