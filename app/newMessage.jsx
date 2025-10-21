import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { collection, addDoc, getDocs, query, where, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { useRouter } from "expo-router";

export default function NewMessage() {
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const sendMessage = async () => {
    setError("");

    if (!recipientEmail.trim() || !message.trim()) {
      setError("Please fill in both fields.");
      return;
    }

    setLoading(true);

    try {
      const q = query(collection(db, "users"), where("email", "==", recipientEmail));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError(`❌ No user found with email "${recipientEmail}".`);
        setLoading(false);
        return;
      }

      const recipientDoc = querySnapshot.docs[0];
      const recipientId = recipientDoc.id;

      await addDoc(collection(db, `users/${recipientId}/inbox`), {
        from: auth.currentUser.email,
        text: message,
        createdAt: serverTimestamp(),
      });

      setRecipientEmail("");
      setMessage("");
      setError("");
      alert(`✅ Message sent to ${recipientEmail}!`);
    } catch (err) {
      console.error(err);
      setError("❌ Failed to send your message. Try again.");
    }

    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={styles.innerContainer}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
          <Text style={styles.backText}>⬅ Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>📤 Send a Message</Text>
        <Text style={styles.subtitle}>Send a private message using the recipient's email</Text>

        <TextInput
          style={styles.input}
          placeholder="Recipient email (e.g. user@example.com)"
          value={recipientEmail}
          onChangeText={setRecipientEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Type your message..."
          value={message}
          onChangeText={setMessage}
          multiline
          textAlignVertical="top"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={[styles.button, loading && { opacity: 0.6 }]} onPress={sendMessage} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? "Sending..." : "Send Message"}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E5E7EB", paddingHorizontal: 24, justifyContent: "center" },
  innerContainer: { backgroundColor: "#fff", borderRadius: 20, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 5 },
  backButton: { marginBottom: 15, padding: 8, alignSelf: "flex-start", backgroundColor: "#F3F4F6", borderRadius: 10 },
  backText: { fontSize: 16, color: "#4F46E5", fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", color: "#4F46E5", marginBottom: 8 },
  subtitle: { textAlign: "center", color: "#6b6b6b", marginBottom: 20, fontSize: 15 },
  input: { borderWidth: 1, borderColor: "#dcdcdc", borderRadius: 12, padding: 14, fontSize: 16, backgroundColor: "#fdfdfd", marginBottom: 15 },
  errorText: { color: "#EF4444", marginBottom: 10, fontWeight: "500" },
  button: { backgroundColor: "#4F46E5", paddingVertical: 14, borderRadius: 12, alignItems: "center", shadowColor: "#4F46E5", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.3, shadowRadius: 5 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 18 },
});
