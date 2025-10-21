import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { auth, db } from "../../firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useRouter } from "expo-router";

export default function Profile() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState(auth.currentUser?.email || "");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const router = useRouter();
  const userDocRef = doc(db, "users", auth.currentUser.uid);

  // Fetch user data from Firestore
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          setUsername(docSnap.data().username || "");
        }
      } catch (error) {
        console.error(error);
        Alert.alert("Error", "Failed to fetch user data.");
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  // Save username
  const handleSave = async () => {
    if (!username.trim()) {
      Alert.alert("⚠️ Invalid Username", "Username cannot be empty.");
      return;
    }

    setSaving(true);
    try {
      await updateDoc(userDocRef, { username });
      Alert.alert("✅ Success", "Username updated successfully!");
    } catch (error) {
      console.error(error);
      Alert.alert("❌ Error", "Failed to update username.");
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
        <Text style={styles.backText}>⬅ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>👤 Profile</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={[styles.input, { backgroundColor: "#e5e7eb" }]}
        value={email}
        editable={false}
      />

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        placeholder="Enter your username"
      />

      <TouchableOpacity
        style={[styles.button, saving && { opacity: 0.6 }]}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.buttonText}>{saving ? "Saving..." : "Save Changes"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E7EB",
    padding: 24,
    justifyContent: "center",
  },
  backButton: {
    marginBottom: 15,
    padding: 8,
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  backText: { fontSize: 16, color: "#4F46E5", fontWeight: "600" },
  title: { fontSize: 28, fontWeight: "bold", color: "#4F46E5", textAlign: "center", marginBottom: 30 },
  label: { fontSize: 16, color: "#374151", marginBottom: 6, fontWeight: "500" },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 18 },
});
