// app/(tabs)/index.tsx
import React, { useState } from "react";
import { 
  View, 
  TextInput, 
  Button, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Alert, 
  Platform 
} from "react-native";
import axios from "axios";
import Constants from "expo-constants";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Choose correct URL dynamically
  const getBaseUrl = () => {
    // 👉 if you're using ngrok — paste your ngrok URL here to override
    const NGROK_URL = "https://25872e827cf8.ngrok-free.app"; // e.g. "https://25872e827cf8.ngrok-free.app"

    if (NGROK_URL) return NGROK_URL;

    if (Platform.OS === "android") {
      // Emulator handling
      return __DEV__ && Constants.executionEnvironment === "storeClient"
        ? "http://192.168.100.77:3000"
        : "http://10.0.2.2:3000";
    }

    // iOS simulator or physical device on same Wi-Fi
    return "http://192.168.100.77:3000";
  };

  const BASE_URL = getBaseUrl();
  const PAYMENT_URL = `${BASE_URL}/api/payment-success`; // ✅ for sending WhatsApp payment message
  const CALCULATE_URL = `${BASE_URL}/calculate`;         // ✅ for calculator if needed

  const handlePayment = async () => {
    if (!name || !amount || !phone) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (phone.length < 11) {
      Alert.alert("Error", "Please enter a valid phone number");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(PAYMENT_URL, {
        name,
        amount,
        phone,
      });

      if (res.data.success) {
        Alert.alert("✅ Success", "Payment message sent via WhatsApp!");
        setName("");
        setAmount("");
        setPhone("");
      } else {
        Alert.alert("Error", "Failed to send message");
      }
    } catch (err) {
      console.error("Payment Error:", err);
      Alert.alert(
        "Error",
        "Failed to send payment message. Please check:\n\n1. Server is running\n2. Correct IP or ngrok URL\n3. Internet connection"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>WhatsApp Payment Notifications</Text>
      <Text style={styles.subtitle}>
        Send payment confirmations via WhatsApp
      </Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Customer Name"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <TextInput
          style={styles.input}
          placeholder="Amount"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number (e.g., 923001234567)"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          maxLength={12}
        />
        <View style={styles.button}>
          <Button
            title={loading ? "Sending..." : "Send Payment Notification"}
            onPress={handlePayment}
            disabled={loading}
            color="#25D366"
          />
        </View>
      </View>

      <Text style={styles.serverInfo}>Server URL: {PAYMENT_URL}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20, backgroundColor: "#f5f5f5" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 10, color: "#333" },
  subtitle: { fontSize: 16, textAlign: "center", marginBottom: 40, color: "#666" },
  form: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 15,
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
  },
  button: { marginTop: 10, borderRadius: 8, overflow: "hidden" },
  serverInfo: { fontSize: 12, textAlign: "center", color: "#999", marginTop: 10 },
});
