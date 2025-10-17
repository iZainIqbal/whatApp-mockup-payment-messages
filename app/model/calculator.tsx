// app/calculator-modal.tsx
import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function CalculatorModal() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);

  
  const API_BASE_URL = `https://25872e827cf8.ngrok-free.app/api/payment-success`;

  const handleCalculate = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}`, {
        a: Number(a),
        b: Number(b),
      });
      setResult(res.data.result);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to connect to server");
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
      <Button title="Calculate & Send WhatsApp" onPress={handleCalculate} />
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