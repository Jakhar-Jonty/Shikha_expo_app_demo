import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from "../../contexts/AuthContext"
import { useRouter } from "expo-router"

const { width } = Dimensions.get('window')

export default function Dashboard() {
  const { user, logout, switchRole } = useAuth()
  const router = useRouter()

  const renderAdminDashboard = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>{user?.name.charAt(0)}</Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.welcomeText}>Welcome back, {user?.name}</Text>
              <View style={styles.roleBadge}>
                <Ionicons name="shield-checkmark" size={14} color="white" />
                <Text style={styles.roleText}>Administrator</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#64748B" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, styles.statCardPrimary]}>
          <View style={styles.statIconContainer}>
            <Ionicons name="people" size={24} color="#4F46E5" />
          </View>
          <Text style={styles.statNumber}>156</Text>
          <Text style={styles.statLabel}>Students</Text>
          <View style={styles.statTrend}>
            <Ionicons name="trending-up" size={12} color="#10B981" />
            <Text style={styles.statTrendText}>+12%</Text>
          </View>
        </View>
        <View style={[styles.statCard, styles.statCardSecondary]}>
          <View style={styles.statIconContainer}>
            <Ionicons name="person" size={24} color="#059669" />
          </View>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Teachers</Text>
          <View style={styles.statTrend}>
            <Ionicons name="trending-up" size={12} color="#10B981" />
            <Text style={styles.statTrendText}>+2</Text>
          </View>
        </View>
        <View style={[styles.statCard, styles.statCardTertiary]}>
          <View style={styles.statIconContainer}>
            <Ionicons name="library" size={24} color="#DC2626" />
          </View>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Batches</Text>
          <View style={styles.statTrend}>
            <Ionicons name="trending-up" size={12} color="#10B981" />
            <Text style={styles.statTrendText}>+1</Text>
          </View>
        </View>
        <View style={[styles.statCard, styles.statCardQuaternary]}>
          <View style={styles.statIconContainer}>
            <Ionicons name="document-text" size={24} color="#7C3AED" />
          </View>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Tests</Text>
          <View style={styles.statTrend}>
            <Ionicons name="trending-up" size={12} color="#10B981" />
            <Text style={styles.statTrendText}>+5</Text>
          </View>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/students")}>
            <Ionicons name="person-add" size={32} color="#4F46E5" />
            <Text style={styles.actionText}>Add Student</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/teachers")}>
            <Ionicons name="school" size={32} color="#059669" />
            <Text style={styles.actionText}>Add Teacher</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/tests")}>
            <Ionicons name="add-circle" size={32} color="#DC2626" />
            <Text style={styles.actionText}>Create Test</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="analytics" size={32} color="#7C3AED" />
            <Text style={styles.actionText}>View Reports</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.recentActivity}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityItem}>
          <Ionicons name="checkmark-circle" size={20} color="#059669" />
          <Text style={styles.activityText}>Alice Johnson completed Math Test 1</Text>
          <Text style={styles.activityTime}>2h ago</Text>
        </View>
        <View style={styles.activityItem}>
          <Ionicons name="person-add" size={20} color="#4F46E5" />
          <Text style={styles.activityText}>New student Bob Smith enrolled</Text>
          <Text style={styles.activityTime}>4h ago</Text>
        </View>
        <View style={styles.activityItem}>
          <Ionicons name="document" size={20} color="#DC2626" />
          <Text style={styles.activityText}>Physics Test 2 created by Dr. Wilson</Text>
          <Text style={styles.activityTime}>1d ago</Text>
        </View>
      </View>

      <View style={styles.roleSwitch}>
        <Text style={styles.sectionTitle}>Demo Role Switch</Text>
        <View style={styles.roleButtons}>
          <TouchableOpacity style={[styles.roleButton, styles.teacherButton]} onPress={() => switchRole("teacher")}>
            <Text style={styles.roleButtonText}>Switch to Teacher</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roleButton, styles.studentButton]} onPress={() => switchRole("student")}>
            <Text style={styles.roleButtonText}>Switch to Student</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )

  const renderTeacherDashboard = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome back, {user?.name}</Text>
        <Text style={styles.roleText}>Teacher</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="library" size={24} color="#4F46E5" />
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>My Batches</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="people" size={24} color="#059669" />
          <Text style={styles.statNumber}>45</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="document-text" size={24} color="#DC2626" />
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Tests Created</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="folder" size={24} color="#7C3AED" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Materials</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>My Batches</Text>
        <View style={styles.batchList}>
          <View style={styles.batchCard}>
            <Text style={styles.batchName}>JEE Main 2024</Text>
            <Text style={styles.batchStudents}>25 students</Text>
          </View>
          <View style={styles.batchCard}>
            <Text style={styles.batchName}>NEET 2024</Text>
            <Text style={styles.batchStudents}>20 students</Text>
          </View>
        </View>
      </View>

      <View style={styles.roleSwitch}>
        <Text style={styles.sectionTitle}>Demo Role Switch</Text>
        <View style={styles.roleButtons}>
          <TouchableOpacity style={[styles.roleButton, styles.adminButton]} onPress={() => switchRole("admin")}>
            <Text style={styles.roleButtonText}>Switch to Admin</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roleButton, styles.studentButton]} onPress={() => switchRole("student")}>
            <Text style={styles.roleButtonText}>Switch to Student</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )

  const renderStudentDashboard = () => (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome back, {user?.name}</Text>
        <Text style={styles.roleText}>Student</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="library" size={24} color="#4F46E5" />
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>My Batches</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="document-text" size={24} color="#059669" />
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Pending Tests</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle" size={24} color="#DC2626" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="trophy" size={24} color="#7C3AED" />
          <Text style={styles.statNumber}>85%</Text>
          <Text style={styles.statLabel}>Avg Score</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Upcoming Tests</Text>
        <View style={styles.testList}>
          <View style={styles.testCard}>
            <Text style={styles.testTitle}>Mathematics Mock Test 2</Text>
            <Text style={styles.testDetails}>Due: Tomorrow, 2:00 PM</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Test</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.testCard}>
            <Text style={styles.testTitle}>Physics Practice Test</Text>
            <Text style={styles.testDetails}>Due: Dec 25, 10:00 AM</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Test</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.roleSwitch}>
        <Text style={styles.sectionTitle}>Demo Role Switch</Text>
        <View style={styles.roleButtons}>
          <TouchableOpacity style={[styles.roleButton, styles.adminButton]} onPress={() => switchRole("admin")}>
            <Text style={styles.roleButtonText}>Switch to Admin</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roleButton, styles.teacherButton]} onPress={() => switchRole("teacher")}>
            <Text style={styles.roleButtonText}>Switch to Teacher</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )

  switch (user?.role) {
    case "admin":
      return renderAdminDashboard()
    case "teacher":
      return renderTeacherDashboard()
    case "student":
      return renderStudentDashboard()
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
    padding: 20,
    paddingTop: 60,
    backgroundColor: "white",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  userDetails: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 4,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4F46E5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  roleText: {
    fontSize: 12,
    color: "white",
    fontWeight: "500",
    marginLeft: 4,
  },
  notificationButton: {
    position: "relative",
    padding: 8,
  },
  notificationDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 16,
    gap: 12,
  },
  statCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    flex: 1,
    minWidth: "45%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statCardPrimary: {
    borderLeftWidth: 4,
    borderLeftColor: "#4F46E5",
  },
  statCardSecondary: {
    borderLeftWidth: 4,
    borderLeftColor: "#059669",
  },
  statCardTertiary: {
    borderLeftWidth: 4,
    borderLeftColor: "#DC2626",
  },
  statCardQuaternary: {
    borderLeftWidth: 4,
    borderLeftColor: "#7C3AED",
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 8,
  },
  statTrend: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statTrendText: {
    fontSize: 12,
    color: "#059669",
    fontWeight: "500",
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 12,
  },
  quickActions: {
    padding: 16,
  },
  actionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    flex: 1,
    minWidth: "45%",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  actionText: {
    fontSize: 14,
    color: "#1E293B",
    marginTop: 8,
    textAlign: "center",
  },
  recentActivity: {
    padding: 16,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: "#1E293B",
    marginLeft: 12,
  },
  activityTime: {
    fontSize: 12,
    color: "#64748B",
  },
  roleSwitch: {
    padding: 16,
    marginBottom: 20,
  },
  roleButtons: {
    flexDirection: "row",
    gap: 12,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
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
  batchList: {
    gap: 12,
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
  },
  batchStudents: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },
  testList: {
    gap: 12,
  },
  testCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  testTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  testDetails: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 12,
  },
  startButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  startButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
})
