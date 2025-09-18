
import { useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native"
import { useRouter } from "expo-router"
import { useAuth, type UserRole } from "../contexts/AuthContext"
import { Ionicons } from "@expo/vector-icons"

const { width } = Dimensions.get('window')

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const { login, switchRole } = useAuth()
  const router = useRouter()

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields")
      return
    }

    setLoading(true)
    const success = await login(email, password)
    setLoading(false)

    if (success) {
      router.replace("/(tabs)")
    } else {
      Alert.alert("Error", "Invalid credentials")
    }
  }

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role)
    router.replace("/(tabs)")
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={styles.background}>
        <View style={styles.gradient} />
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="school" size={40} color="#4F46E5" />
            </View>
            <Text style={styles.title}>Siksha Academy</Text>
            <Text style={styles.subtitle}>Empowering Education Through Technology</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#64748B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#64748B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#94A3B8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.buttonText}>{loading ? "Signing in..." : "Sign In"}</Text>
              <Ionicons name="arrow-forward" size={20} color="white" style={styles.buttonIcon} />
            </TouchableOpacity>
          </View>

          <View style={styles.demoSection}>
            <View style={styles.demoHeader}>
              <Ionicons name="flash" size={20} color="#F59E0B" />
              <Text style={styles.demoTitle}>Quick Demo Access</Text>
            </View>
            <Text style={styles.demoSubtitle}>Try different user roles instantly</Text>
            
            <View style={styles.roleButtons}>
              <TouchableOpacity style={[styles.roleButton, styles.adminButton]} onPress={() => handleRoleSwitch("admin")}>
                <Ionicons name="shield-checkmark" size={16} color="white" />
                <Text style={styles.roleButtonText}>Admin</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.roleButton, styles.teacherButton]}
                onPress={() => handleRoleSwitch("teacher")}
              >
                <Ionicons name="school" size={16} color="white" />
                <Text style={styles.roleButtonText}>Teacher</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.roleButton, styles.studentButton]}
                onPress={() => handleRoleSwitch("student")}
              >
                <Ionicons name="person" size={16} color="white" />
                <Text style={styles.roleButtonText}>Student</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.credentialsInfo}>
              <Text style={styles.credentialsTitle}>Demo Credentials:</Text>
              <Text style={styles.credentialsText}>admin@siksha.com / teacher@siksha.com / student@siksha.com</Text>
              <Text style={styles.credentialsText}>Password: password</Text>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
    backgroundColor: '#4F46E5',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginBottom: 32,
  },
  form: {
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: "#1E293B",
  },
  button: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonIcon: {
    marginLeft: 8,
  },
  demoSection: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  demoHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
    marginLeft: 8,
  },
  demoSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 20,
  },
  roleButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 20,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  adminButton: {
    backgroundColor: "#DC2626",
  },
  teacherButton: {
    backgroundColor: "#059669",
  },
  studentButton: {
    backgroundColor: "#2563EB",
  },
  roleButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  credentialsInfo: {
    backgroundColor: "#F1F5F9",
    borderRadius: 8,
    padding: 12,
  },
  credentialsTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 4,
  },
  credentialsText: {
    fontSize: 11,
    color: "#64748B",
    marginBottom: 2,
  },
})
