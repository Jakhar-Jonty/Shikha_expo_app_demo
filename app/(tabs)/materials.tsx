
import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Modal, Alert } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from "../../contexts/AuthContext"
import { dummyStudyMaterials, dummyBatches, type StudyMaterial } from "../../data/dummyData"

export default function MaterialsScreen() {
  const { user } = useAuth()
  const [materials, setMaterials] = useState<StudyMaterial[]>(dummyStudyMaterials)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingMaterial, setEditingMaterial] = useState<StudyMaterial | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "document" as "document" | "image" | "video",
    batches: [] as string[],
  })

  // Filter materials based on user role
  const getFilteredMaterials = () => {
    if (user?.role === "admin") {
      return materials
    } else if (user?.role === "teacher") {
      return materials.filter(
        (material) =>
          material.uploadedBy === user.id || material.uploadedBy === "teacher1" || material.uploadedBy === "teacher2",
      )
    } else if (user?.role === "student") {
      return materials.filter((material) => material.batches.some((batchId) => user.batches?.includes(batchId)))
    }
    return []
  }

  const handleAddMaterial = () => {
    setEditingMaterial(null)
    setFormData({
      title: "",
      description: "",
      type: "document",
      batches: [],
    })
    setModalVisible(true)
  }

  const handleEditMaterial = (material: StudyMaterial) => {
    setEditingMaterial(material)
    setFormData({
      title: material.title,
      description: material.description,
      type: material.type,
      batches: material.batches,
    })
    setModalVisible(true)
  }

  const handleSaveMaterial = () => {
    if (!formData.title || !formData.description) {
      Alert.alert("Error", "Please fill in all required fields")
      return
    }

    const materialData = {
      ...formData,
      url: `https://example.com/${formData.title.toLowerCase().replace(/\s+/g, "-")}.${
        formData.type === "document" ? "pdf" : formData.type === "image" ? "jpg" : "mp4"
      }`,
    }

    if (editingMaterial) {
      setMaterials((prev) =>
        prev.map((material) => (material.id === editingMaterial.id ? { ...material, ...materialData } : material)),
      )
    } else {
      const newMaterial: StudyMaterial = {
        id: `material${Date.now()}`,
        ...materialData,
        uploadedBy: user?.id || "admin",
        createdAt: new Date().toISOString().split("T")[0],
      }
      setMaterials((prev) => [...prev, newMaterial])
    }

    setModalVisible(false)
  }

  const handleDeleteMaterial = (materialId: string) => {
    Alert.alert("Delete Material", "Are you sure you want to delete this study material?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setMaterials((prev) => prev.filter((m) => m.id !== materialId))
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

  const getAvailableBatches = () => {
    if (user?.role === "admin") {
      return dummyBatches
    } else if (user?.role === "teacher") {
      return dummyBatches.filter((batch) => user.batches?.includes(batch.id))
    }
    return []
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "document":
        return "document-text"
      case "image":
        return "image"
      case "video":
        return "videocam"
      default:
        return "document"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "document":
        return "#DC2626"
      case "image":
        return "#059669"
      case "video":
        return "#7C3AED"
      default:
        return "#64748B"
    }
  }

  const canUploadMaterial = user?.role === "admin" || user?.role === "teacher"

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Study Materials</Text>
        {canUploadMaterial && (
          <TouchableOpacity style={styles.addButton} onPress={handleAddMaterial}>
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.materialGrid}>
          {getFilteredMaterials().map((material) => (
            <View key={material.id} style={styles.materialCard}>
              <View style={styles.materialHeader}>
                <View style={[styles.typeIcon, { backgroundColor: getTypeColor(material.type) }]}>
                  <Ionicons name={getTypeIcon(material.type) as any} size={24} color="white" />
                </View>
                {canUploadMaterial && (
                  <View style={styles.materialActions}>
                    <TouchableOpacity style={styles.editButton} onPress={() => handleEditMaterial(material)}>
                      <Ionicons name="pencil" size={14} color="#4F46E5" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteMaterial(material.id)}>
                      <Ionicons name="trash" size={14} color="#DC2626" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <Text style={styles.materialTitle}>{material.title}</Text>
              <Text style={styles.materialDescription}>{material.description}</Text>

              <View style={styles.batchTags}>
                {material.batches.map((batchId) => {
                  const batch = dummyBatches.find((b) => b.id === batchId)
                  return (
                    <View key={batchId} style={styles.batchTag}>
                      <Text style={styles.batchTagText}>{batch?.name}</Text>
                    </View>
                  )
                })}
              </View>

              <TouchableOpacity style={styles.downloadButton}>
                <Ionicons name="download" size={16} color="#4F46E5" />
                <Text style={styles.downloadText}>Download</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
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
              <Text style={styles.modalTitle}>{editingMaterial ? "Edit Material" : "Upload Material"}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Title *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.title}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, title: text }))}
                  placeholder="Enter material title"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description *</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={formData.description}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, description: text }))}
                  placeholder="Enter material description"
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Type</Text>
                <View style={styles.typeOptions}>
                  {(["document", "image", "video"] as const).map((type) => (
                    <TouchableOpacity
                      key={type}
                      style={[styles.typeOption, formData.type === type && styles.typeOptionSelected]}
                      onPress={() => setFormData((prev) => ({ ...prev, type }))}
                    >
                      <Ionicons
                        name={getTypeIcon(type) as any}
                        size={20}
                        color={formData.type === type ? "white" : "#64748B"}
                      />
                      <Text style={[styles.typeOptionText, formData.type === type && styles.typeOptionTextSelected]}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Assign to Batches</Text>
                {getAvailableBatches().map((batch) => (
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

              <View style={styles.uploadSection}>
                <TouchableOpacity style={styles.uploadButton}>
                  <Ionicons name="cloud-upload" size={24} color="#4F46E5" />
                  <Text style={styles.uploadText}>Choose File to Upload</Text>
                  <Text style={styles.uploadSubtext}>
                    {formData.type === "document"
                      ? "PDF, DOC, DOCX"
                      : formData.type === "image"
                        ? "JPG, PNG, GIF"
                        : "MP4, AVI, MOV"}
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveMaterial}>
                <Text style={styles.saveButtonText}>{editingMaterial ? "Update" : "Upload"} Material</Text>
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
  materialGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  materialCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    width: "48%",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  materialHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  typeIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  materialActions: {
    flexDirection: "row",
    gap: 4,
  },
  editButton: {
    padding: 4,
  },
  deleteButton: {
    padding: 4,
  },
  materialTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 4,
  },
  materialDescription: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 12,
    lineHeight: 20,
  },
  batchTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
    gap: 4,
  },
  batchTag: {
    backgroundColor: "#EEF2FF",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  batchTagText: {
    fontSize: 10,
    color: "#4F46E5",
  },
  downloadButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 6,
    paddingVertical: 8,
    gap: 4,
  },
  downloadText: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "500",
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
    width: "95%",
    maxHeight: "90%",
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
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  typeOptions: {
    flexDirection: "row",
    gap: 8,
  },
  typeOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    gap: 8,
  },
  typeOptionSelected: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  typeOptionText: {
    fontSize: 14,
    color: "#64748B",
  },
  typeOptionTextSelected: {
    color: "white",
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
  uploadSection: {
    marginTop: 8,
  },
  uploadButton: {
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderStyle: "dashed",
    borderRadius: 8,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  uploadText: {
    fontSize: 16,
    color: "#4F46E5",
    fontWeight: "500",
    marginTop: 8,
  },
  uploadSubtext: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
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
