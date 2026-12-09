import { View, Text, Alert, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Contact, requestPermissionsAsync, ContactField, ContactsSortOrder, } from 'expo-contacts';
export default function emergencyContacts() {

    const [contacts, setContact] = useState([]);




    useEffect(() => {
        ContactsFetch();
    }, [])

    async function ContactsFetch() {
        

        const permission = await requestPermissionsAsync();
        // console.log("Permissions is called!", permission);
        if (!permission.granted) {
            Alert.alert("Permission denied");
            return;
        }

        const res = await Contact.getAllDetails([ContactField.FULL_NAME, ContactField.PHONES], { sortOrder: ContactsSortOrder.GivenName })
        console.log("data is a", res);
        setContact(res);

    }

    return (
        <View style={{ flex: 1, margin: 20, padding: 30 }}>
            <Text>Contacts...</Text>
            <FlatList
                data={contacts}
                keyExtractor={((item) => item.id.toString())}
                renderItem={({ item }) => {
                    return (
                        <View style={{ marginVertical: 10 }} >
                            <Text>{item?.fullName || "No Name"}</Text>
                            <Text>{item?.phones?.[0]?.number || "NULL"}</Text>
                        </View>
                    )
                }}

            />
        </View>
    )
}