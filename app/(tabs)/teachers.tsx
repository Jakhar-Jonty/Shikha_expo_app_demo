
import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Modal, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { dummyTeachers, dummyBatches, type Teacher } from "../../data/dummyData"

export default function TeachersScreen() {
  const [teachers, setTeachers] = useState<Teacher[]>(dummyTeachers)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    batches: [] as string[],
  })

  const handleAddTeacher = () => {
    setEditingTeacher(null)
    setFormData({ name: "", email: "", subject: "", batches: [] })
    setModalVisible(true)
  }

  const handleEditTeacher = (teacher: Teacher) => {
    setEditingTeacher(teacher)
    setFormData({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      batches: teacher.batches,
    })
    setModalVisible(true)
  }

  const handleSaveTeacher = () => {
    if (!formData.name || !formData.email || !formData.subject) {
      Alert.alert("Error", "Please fill in all required fields")
      return
    }

    if (editingTeacher) {
      setTeachers((prev) =>
        prev.map((teacher) => (teacher.id === editingTeacher.id ? { ...teacher, ...formData } : teacher)),
      )
    } else {
      const newTeacher: Teacher = {
        id: `teacher${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setTeachers((prev) => [...prev, newTeacher])
    }

    setModalVisible(false)
    setFormData({ name: "", email: "", subject: "", batches: [] })
  }

  const handleDeleteTeacher = (teacherId: string) => {
    Alert.alert("Delete Teacher", "Are you sure you want to delete this teacher?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setTeachers((prev) => prev.filter((t) => t.id !== teacherId))
        },
      },
    ])
  }

  const toggleBatch = (batchId: string) => {
    setFormData((prev) => ({
      ...prev,
      batches: prev.batches.includes(batchId)
        ? prev.batches.filter((id) => id !== batchId)
        : [...prev.batches, batchId],
    }))
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Teacher Management</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddTeacher}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {teachers.map((teacher) => (
          <View key={teacher.id} style={styles.teacherCard}>
            <View style={styles.teacherInfo}>
              <Text style={styles.teacherName}>{teacher.name}</Text>
              <Text style={styles.teacherEmail}>{teacher.email}</Text>
              <Text style={styles.teacherSubject}>{teacher.subject}</Text>
              <View style={styles.batchTags}>
                {teacher.batches.map((batchId) => {
                  const batch = dummyBatches.find((b) => b.id === batchId)
                  return (
                    <View key={batchId} style={styles.batchTag}>
                      <Text style={styles.batchTagText}>{batch?.name}</Text>
                    </View>
                  )
                })}
              </View>
            </View>
            <View style={styles.teacherActions}>
              <TouchableOpacity style={styles.editButton} onPress={() => handleEditTeacher(teacher)}>
                <Ionicons name="pencil" size={16} color="#4F46E5" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTeacher(teacher.id)}>
                <Ionicons name="trash" size={16} color="#DC2626" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingTeacher ? "Edit Teacher" : "Add Teacher"}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Name *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.name}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, name: text }))}
                  placeholder="Enter teacher name"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.email}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, email: text }))}
                  placeholder="Enter email address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Subject *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.subject}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, subject: text }))}
                  placeholder="Enter subject"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Assign to Batches</Text>
                {dummyBatches.map((batch) => (
                  <TouchableOpacity
                    key={batch.id}
                    style={[styles.batchOption, formData.batches.includes(batch.id) && styles.batchOptionSelected]}
                    onPress={() => toggleBatch(batch.id)}
                  >
                    <Text
                      style={[
                        styles.batchOptionText,
                        formData.batches.includes(batch.id) && styles.batchOptionTextSelected,
                      ]}
                    >
                      {batch.name}
                    </Text>
                    {formData.batches.includes(batch.id) && <Ionicons name="checkmark" size={20} color="white" />}
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveTeacher}>
                <Text style={styles.saveButtonText}>{editingTeacher ? "Update" : "Add"} Teacher</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 60,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
  },
  addButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 8,
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  teacherCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  teacherInfo: {
    flex: 1,
  },
  teacherName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  teacherEmail: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },
  teacherSubject: {
    fontSize: 14,
    color: "#059669",
    marginTop: 2,
    fontWeight: "500",
  },
  batchTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
    gap: 4,
  },
  batchTag: {
    backgroundColor: "#EEF2FF",
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  batchTagText: {
    fontSize: 12,
    color: "#4F46E5",
  },
  teacherActions: {
    flexDirection: "row",
    gap: 8,
  },
  editButton: {
    padding: 8,
  },
  deleteButton: {
    padding: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 12,
    width: "90%",
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
  },
  modalBody: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1E293B",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  batchOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    marginBottom: 8,
  },
  batchOptionSelected: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  batchOptionText: {
    fontSize: 14,
    color: "#1E293B",
  },
  batchOptionTextSelected: {
    color: "white",
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    color: "#64748B",
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#4F46E5",
    alignItems: "center",
  },
  saveButtonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
})
