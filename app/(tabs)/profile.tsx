import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from "../../contexts/AuthContext"
import { useRouter } from "expo-router"
import { dummyBatches } from "../../data/dummyData"

export default function ProfileScreen() {
  const { user, logout, switchRole } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout()
          router.replace("/login")
        },
      },
    ])
  }

  const getUserBatches = () => {
    if (!user?.batches) return []
    return dummyBatches.filter((batch) => user.batches?.includes(batch.id))
  }

  const renderAdminProfile = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name.charAt(0)}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userRole}>Administrator</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="mail" size={20} color="#64748B" />
              <Text style={styles.infoText}>{user?.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="shield-checkmark" size={20} color="#64748B" />
              <Text style={styles.infoText}>Full System Access</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>156</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Teachers</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Batches</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24</Text>
              <Text style={styles.statLabel}>Tests</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Demo Controls</Text>
          <View style={styles.roleButtons}>
            <TouchableOpacity style={[styles.roleButton, styles.teacherButton]} onPress={() => switchRole("teacher")}>
              <Ionicons name="school" size={20} color="white" />
              <Text style={styles.roleButtonText}>Switch to Teacher</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.roleButton, styles.studentButton]} onPress={() => switchRole("student")}>
              <Ionicons name="person" size={20} color="white" />
              <Text style={styles.roleButtonText}>Switch to Student</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color="#DC2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )

  const renderTeacherProfile = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name.charAt(0)}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userRole}>Teacher</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="mail" size={20} color="#64748B" />
              <Text style={styles.infoText}>{user?.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="book" size={20} color="#64748B" />
              <Text style={styles.infoText}>Mathematics Teacher</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Batches</Text>
          <View style={styles.batchList}>
            {getUserBatches().map((batch) => (
              <View key={batch.id} style={styles.batchCard}>
                <Text style={styles.batchName}>{batch.name}</Text>
                <Text style={styles.batchStudents}>{batch.students.length} students</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Teaching Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Batches</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>45</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Tests</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Materials</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Demo Controls</Text>
          <View style={styles.roleButtons}>
            <TouchableOpacity style={[styles.roleButton, styles.adminButton]} onPress={() => switchRole("admin")}>
              <Ionicons name="shield" size={20} color="white" />
              <Text style={styles.roleButtonText}>Switch to Admin</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.roleButton, styles.studentButton]} onPress={() => switchRole("student")}>
              <Ionicons name="person" size={20} color="white" />
              <Text style={styles.roleButtonText}>Switch to Student</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color="#DC2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )

  const renderStudentProfile = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name.charAt(0)}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userRole}>Student</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="mail" size={20} color="#64748B" />
              <Text style={styles.infoText}>{user?.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="school" size={20} color="#64748B" />
              <Text style={styles.infoText}>Student ID: STU001</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Batches</Text>
          <View style={styles.batchList}>
            {getUserBatches().map((batch) => (
              <View key={batch.id} style={styles.batchCard}>
                <Text style={styles.batchName}>{batch.name}</Text>
                <Text style={styles.batchStudents}>{batch.description}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Academic Performance</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Tests Taken</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Avg Score</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Rank</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          <View style={styles.achievementList}>
            <View style={styles.achievementItem}>
              <Ionicons name="trophy" size={20} color="#F59E0B" />
              <Text style={styles.achievementText}>Top 10 in Mathematics Mock Test</Text>
            </View>
            <View style={styles.achievementItem}>
              <Ionicons name="medal" size={20} color="#10B981" />
              <Text style={styles.achievementText}>Perfect Score in Physics Quiz</Text>
            </View>
            <View style={styles.achievementItem}>
              <Ionicons name="star" size={20} color="#8B5CF6" />
              <Text style={styles.achievementText}>5 Day Study Streak</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Demo Controls</Text>
          <View style={styles.roleButtons}>
            <TouchableOpacity style={[styles.roleButton, styles.adminButton]} onPress={() => switchRole("admin")}>
              <Ionicons name="shield" size={20} color="white" />
              <Text style={styles.roleButtonText}>Switch to Admin</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.roleButton, styles.teacherButton]} onPress={() => switchRole("teacher")}>
              <Ionicons name="school" size={20} color="white" />
              <Text style={styles.roleButtonText}>Switch to Teacher</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color="#DC2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )

  switch (user?.role) {
    case "admin":
      return renderAdminProfile()
    case "teacher":
      return renderTeacherProfile()
    case "student":
      return renderStudentProfile()
    default:
      return (
        <View style={styles.container}>
          <Text>Loading...</Text>
        </View>
      )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    backgroundColor: "white",
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  avatarContainer: {
    alignItems: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  userRole: {
    fontSize: 16,
    color: "#64748B",
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  infoText: {
    fontSize: 16,
    color: "#1E293B",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statItem: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    flex: 1,
    minWidth: "45%",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#64748B",
  },
  batchList: {
    gap: 8,
  },
  batchCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  batchName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 4,
  },
  batchStudents: {
    fontSize: 14,
    color: "#64748B",
  },
  achievementList: {
    gap: 12,
  },
  achievementItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  achievementText: {
    fontSize: 14,
    color: "#1E293B",
    flex: 1,
  },
  roleButtons: {
    flexDirection: "row",
    gap: 12,
  },
  roleButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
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
    fontSize: 14,
    fontWeight: "600",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    borderRadius: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#FEE2E2",
    gap: 8,
    marginTop: 20,
  },
  logoutText: {
    fontSize: 16,
    color: "#DC2626",
    fontWeight: "500",
  },
})
