import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useRouter, Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("⚠️ Missing Info", "Please fill in both fields.");
      return;
    }

    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Login Failed", error.message);
    }

    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>🔑 Welcome Back!</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Gradient Login Button */}
        <LinearGradient
          colors={['#4f46e5', '#8b5cf6']}
          start={[0,0]} end={[1,1]}
          style={[styles.button, loading && { opacity: 0.6 }]}
        >
          <TouchableOpacity onPress={handleLogin} disabled={loading} style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={styles.buttonText}>{loading ? "Logging in..." : "Login"}</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Register Link */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Don't have an account? </Text>
          <Link href="/auth/register" style={styles.registerLink}>
            Register
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e0f7fa", justifyContent: "center", paddingHorizontal: 24 },
  innerContainer: { backgroundColor: "#fff", padding: 24, borderRadius: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 5 },
  title: { fontSize: 28, fontWeight: "bold", color: "#f43f5e", marginBottom: 25, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#dcdcdc", borderRadius: 12, padding: 14, fontSize: 16, backgroundColor: "#fdfdfd", marginBottom: 15 },
  button: { paddingVertical: 14, borderRadius: 12, marginBottom: 15, shadowColor: "#8b5cf6", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 18 },
  registerContainer: { flexDirection: "row", justifyContent: "center", marginTop: 10 },
  registerText: { color: "#6b6b6b", fontSize: 14 },
  registerLink: { color: "#4F46E5", fontWeight: "600", fontSize: 14 },
});
