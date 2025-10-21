import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';

export default function Landing() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>💬 Chatly</Text>
      <Text style={styles.subtitle}>Connect, Chat & Stay in Touch</Text>

      {/* Login Button with Gradient */}
      <LinearGradient
        colors={['#4f46e5', '#8b5cf6']}
        start={[0, 0]}
        end={[1, 1]}
        style={styles.btnPrimary}
      >
        <Link href="/auth/login" style={styles.btnText}>
          Login
        </Link>
      </LinearGradient>

      {/* Register Button */}
      <Link href="/auth/register" style={styles.btnSecondary}>
        Register
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0f7fa", // fresh cyan background
    paddingHorizontal: 24,
  },
  logo: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#f43f5e", // hot pink logo
    marginBottom: 12,
  },
  subtitle: {
    color: "#64748b", // gray-blue
    fontSize: 16,
    textAlign: "center",
    marginBottom: 50,
  },
  btnPrimary: {
    width: "80%",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#8b5cf6",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    textAlign: "center",
  },
  btnSecondary: {
    width: "80%",
    paddingVertical: 16,
    backgroundColor: "#22c55e", // bright green
    color: "#fff",
    borderRadius: 12,
    fontWeight: "700",
    fontSize: 18,
    textAlign: "center",
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
});
