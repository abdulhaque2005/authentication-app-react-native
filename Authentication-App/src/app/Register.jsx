import { View, Text, TextInput, Pressable, Alert } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router'
import asyncStorage from '@react-native-async-storage/async-storage'
import *as authentication from 'expo-local-authentication'
export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");



    const checkBiomatric = async () => {
        const hardware = await authentication.hasHardwareAsync();
        const enrolled = await authentication.isEnrolledAsync();

        if (!hardware || !enrolled) {
            alert("Please setup fingerprint in phone settings");
            return;
        }

        const result = await authentication.authenticateAsync();

        if (result.success) {
            await asyncStorage.setItem("biomatric", "true");
            alert("Biometric enabled successfully!");
        }
    };

    const handleRegister = async () => {
        try {
            if (!name || !password || !email) {
                Alert.alert("Please fill the all input")
                return;
            }
            if (password.length <= 6) {
                Alert.alert("Please Enter the 6 character password!")
                return
            }
            const user = {
                name: name,
                password: password,
                email: email
            }
            const formateUser = JSON.stringify(user);
            console.log(formateUser)
            await asyncStorage.setItem("user", formateUser)
            await checkBiomatric();
            router.replace("/Login")
            // Alert.alert("succse fully register")


        }
        catch (err) {
            Alert.alert("Failed register ")
            console.log("failed register!")
        }
    }


    return (

        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <View style={{ display: "flex", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "green", gap: 40, height: 450, width: 300 }}>
                <View style={{ display: "flex", gap: 30 }}>
                    <Text style={{ fontFamily: "bold", fontSize: 30, textAlign: "center" }}>Register Page</Text>
                    <TextInput placeholder='Enter the name...' value={name} onChangeText={setName} style={{ borderWidth: 1, borderColor: "green", width: 250 }} />
                    <TextInput placeholder='Enter the email...' value={email} onChangeText={setEmail} style={{ borderWidth: 1, borderColor: "green", width: 250 }} />
                    <TextInput placeholder='Enter the password...' value={password} onChangeText={setPassword} style={{ borderWidth: 1, borderColor: "green", width: 250 }} />
                </View>
                <View style={{ gap: 30, display: "flex", alignItems: "center" }}>
                    <Pressable style={{ backgroundColor: "blue", width: 200, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }} onPress={handleRegister}>
                        <Text style={{ color: "white", textAlign: "center", fontSize: 20 }} >Create new Account</Text>
                    </Pressable>
                    <Pressable style={{ backgroundColor: "blue", width: 90, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }} onPress={() => router.replace("/Login")}>
                        <Text style={{ color: "white", textAlign: "center", fontSize: 17 }}>Login</Text>
                    </Pressable>
                </View>

            </View>
        </View>
    )
}