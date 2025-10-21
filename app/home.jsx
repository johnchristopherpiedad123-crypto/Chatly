import { Link, useRouter } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { auth, db } from "../firebaseConfig";
import { collection, onSnapshot } from "firebase/firestore";
import { signOut } from "firebase/auth";
import React, { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  // Fetch messages (Inbox)
  useEffect(() => {
    const q = collection(db, "users", auth.currentUser.uid, "inbox");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds);
      setMessages(data);
      setLoadingMessages(false);
    });
    return () => unsubscribe();
  }, []);

  // Logout
  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/auth/login");
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.header}>Chatly</Text>
        <View style={styles.topButtons}>
          <Link href="/profile" style={styles.iconButton}>
            <Text>👤</Text>
          </Link>
          <TouchableOpacity onPress={handleLogout} style={styles.iconButton}>
            <Text>🚪</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Chat List */}
      {loadingMessages ? (
        <ActivityIndicator size="large" color="#8b5cf6" style={{ marginTop: 50 }} />
      ) : messages.length === 0 ? (
        <Text style={styles.noMessages}>No chats yet.</Text>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => (
            <View style={styles.chatCard}>
              <View style={styles.chatLeft}>
                <Text style={styles.sender}>{item.from}</Text>
                <Text style={styles.messagePreview}>{item.text}</Text>
              </View>
              <Text style={styles.time}>{item.createdAt ? new Date(item.createdAt.seconds * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}</Text>
            </View>
          )}
        />
      )}

      {/* Floating New Chat Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => router.push("/newMessage")}
        activeOpacity={0.8}
      >
        <Text style={styles.floatingButtonText}>✉️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e0f7fa", paddingHorizontal: 15, paddingTop: 40 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  header: { fontSize: 28, fontWeight: "700", color: "#8b5cf6" }, // Bright purple
  topButtons: { flexDirection: "row" },
  iconButton: { marginLeft: 15, padding: 8, backgroundColor: "#ffffff", borderRadius: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 3, elevation: 3 },
  noMessages: { textAlign: "center", marginTop: 50, color: "#64748b" },
  chatCard: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#ffffff", padding: 15, borderRadius: 12, marginBottom: 10, shadowColor: "#8b5cf6", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 3 },
  chatLeft: { flex: 1 },
  sender: { fontWeight: "700", fontSize: 16, marginBottom: 4, color: "#4f46e5" }, // Dark purple
  messagePreview: { color: "#64748b", fontSize: 14 },
  time: { fontSize: 12, color: "#9ca3af" },

  // Floating Button
  floatingButton: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#f43f5e", // Hot pink/red
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#f43f5e",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  floatingButtonText: { fontSize: 28, color: "#fff" },
});
