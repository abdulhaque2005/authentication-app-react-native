import { View, Text, Pressable, Button, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import *as Location from 'expo-location'
export default function locationPage() {
    const [err, setErr] = useState("");
    const [loc, setLocation] = useState(null);

    const handleLocation = async () => {
        try {
            const permission = await Location.requestForegroundPermissionsAsync();
            if (!permission.granted) {
                alert("Location is denied")
                setErr("Location is denied , please make  sure location permission is required");
                return;
            }
            const res = await Location.getCurrentPositionAsync();
            console.log("Result is a ", res);
            setLocation(res);
            console.log(res.coords.accuracy);
            console.log(res.coords.longitude);
            console.log(res.coords.latitude);
            console.log(res.coords.altitude);
            setLocation(res);

        }
        catch (err) {
            Alert.alert("Unable to fetch your loaction check your network")
            console.log("Unable to fetch your loaction check your network!")
        }



    }

    useEffect(() => {
        handleLocation();
    }, [])

    return (
        <View>
            {err ?
                <>
                    <Text style={{ color: "red", fontSize: 10 }}>{err}</Text>
                    <Pressable style={{ backgroundColor: "blue" }}>
                        <Text style={{ color: "white" }} onPress={handleLocation} >Try agian</Text>
                    </Pressable>
                </>

                :
                <View>
                    <Text style={{ color: "green", textAlign: "center" }}>Location Page </Text>
                    {loc &&
                        <View>
                            <Text>Accuracy : {loc?.coords?.accuracy}</Text>
                            <Text>Longituide: {loc?.coords?.longitude}</Text>
                            <Text>Latitude : {loc?.coords?.latitude || null}</Text>
                        </View>

                    }
                </View>

            }

        </View>
    )
}