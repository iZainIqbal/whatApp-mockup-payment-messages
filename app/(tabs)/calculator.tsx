// app/(tabs)/calculator.tsx
import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function CalculatorScreen() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Replace with your actual local IP address
  const LOCAL_IP = "10.0.2.2"; // Change this to your local IP
  const API_BASE_URL = `http://${LOCAL_IP}:3000`;

  const handleCalculate = async () => {
    if (!a || !b) {
      Alert.alert("Error", "Please enter both numbers");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/calculate`, {
        a: Number(a),
        b: Number(b),
        phone: phone || null, // Optional WhatsApp notification
      });
      setResult(res.data.result);
      
      const message = phone 
        ? `Calculation completed! Result: ${res.data.result}\nWhatsApp notification sent to ${phone}`
        : `Calculation completed! Result: ${res.data.result}`;
      
      Alert.alert("Success", message);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to connect to server. Check your IP address and server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculator</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter first number"
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter second number"
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone number for WhatsApp (optional)"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <Button 
        title={loading ? "Calculating..." : "Calculate & Send WhatsApp"} 
        onPress={handleCalculate}
        disabled={loading}
      />
      {result !== null && <Text style={styles.result}>Result: {result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 5 },
  result: { marginTop: 20, fontSize: 18, fontWeight: "bold", textAlign: "center" },
});