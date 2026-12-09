import { View, Text, TextInput, Pressable, Alert } from 'react-native'
import React, { useState } from 'react'
import { Link, router } from 'expo-router'
import asyncStorage from '@react-native-async-storage/async-storage'
import *as authentication from 'expo-local-authentication'
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = async () => {

    if (!email || !password) {
      return Alert.alert("Please make sure enter the email and password")
    }

    if (password.length <= 6) {
      Alert.alert("Please Enter the 6 character password!")
      return;
    }
    try {

      const user = await asyncStorage.getItem("user");
      if (!user) {
        return Alert.alert("User not found!")
      }

      const res = JSON.parse(user);
      console.log("user deatail is a : ", res);
      if (res.password !== password || res.email !== email) {
        return Alert.alert("Invalid email and password")
      }
      // await asyncStorage.removeItem("token");
      router.replace('/(tabs)/Home')
      Alert.alert("Login succssefully!")

    }

    catch (err) {
      console.log("ASYNC STORAGE ERROR:", err);
      Alert.alert("Storage Error", err.message || String(err));
    }
  }



  const handleBiomatric = async () => {
    const enabled = await asyncStorage.getItem("biomatric");
    if (enabled !== "true") {
      alert("Please enable fingerprint during registration");
      return;
    }

    const result = await authentication.authenticateAsync();

    if (result.success) {
      router.replace("/(tabs)/Home");
    }

  }

  return (

    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <View style={{ display: "flex", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "green", gap: 40, width: 290, padding: 20 }}>
        <View style={{ display: "flex", gap: 30 }}>
          <Text style={{ fontFamily: "bold", fontSize: 30, textAlign: "center" }}>Login Page</Text>
          <TextInput placeholder='Enter the email...' value={email} onChangeText={setEmail} style={{ borderWidth: 1, borderColor: "green", width: 250 }} />
          <TextInput placeholder='Enter the password...' value={password} onChangeText={setPassword} style={{ borderWidth: 1, borderColor: "green", width: 250 }} />
        </View>
        <View style={{ gap: 30, display: "flex", alignItems: "center" }}>
          <Pressable style={{ backgroundColor: "blue", width: 90, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }} onPress={handleLogin}>
            <Text style={{ color: "white", textAlign: "center", fontSize: 25 }}>Login</Text>
          </Pressable>
          <Pressable style={{ backgroundColor: "blue", width: 200, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }} onPress={handleBiomatric}>
            <Text style={{ color: "white", textAlign: "center", fontSize: 18 }}>Login With FingerPrint</Text>
          </Pressable>

          <Pressable style={{ backgroundColor: "blue", width: 150, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }} onPress={() => router.push('/Register')}>
            <Text style={{ color: "white", textAlign: "center" }} >Create new Account</Text>
          </Pressable>
        </View>

      </View>
    </View>

  )
}