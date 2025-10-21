import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebaseConfig";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useRouter, Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleRegister = async () => {
    if (!email || !username || !password) {
      Alert.alert("⚠️ Missing Info", "Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        email,
        username,
        createdAt: serverTimestamp(),
      });

      Alert.alert("✅ Registration Successful", "You can now log in.");
      router.push("/auth/login");
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Error", error.message);
    }

    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>📝 Create Account</Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />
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

        {/* Gradient Register Button */}
        <LinearGradient
          colors={['#4f46e5', '#8b5cf6']}
          start={[0,0]} end={[1,1]}
          style={[styles.button, loading && { opacity: 0.6 }]}
        >
          <TouchableOpacity onPress={handleRegister} disabled={loading} style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
            <Text style={styles.buttonText}>{loading ? "Registering..." : "Register"}</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Login Link */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <Link href="/auth/login" style={styles.loginLink}>
            Login
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e0f7fa", justifyContent: "center", paddingHorizontal: 24 },
  innerContainer: { backgroundColor: "#fff", padding: 24, borderRadius: 20, shadowColor: "#000", shadowOffset: { width:0, height:3 }, shadowOpacity: 0.1, shadowRadius:5, elevation:5 },
  title: { fontSize: 28, fontWeight: "bold", color: "#f43f5e", marginBottom: 25, textAlign:"center" },
  input: { borderWidth:1, borderColor:"#dcdcdc", borderRadius:12, padding:14, fontSize:16, backgroundColor:"#fdfdfd", marginBottom:15 },
  button: { paddingVertical:14, borderRadius:12, marginBottom:15, shadowColor:"#8b5cf6", shadowOffset:{width:0, height:3}, shadowOpacity:0.3, shadowRadius:5, elevation:5 },
  buttonText: { color:"#fff", fontWeight:"600", fontSize:18 },
  loginContainer: { flexDirection:"row", justifyContent:"center", marginTop:10 },
  loginText: { color:"#6b6b6b", fontSize:14 },
  loginLink: { color:"#4F46E5", fontWeight:"600", fontSize:14 },
});
