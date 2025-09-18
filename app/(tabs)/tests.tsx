
import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Modal, Alert, Switch } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from "../../contexts/AuthContext"
import { dummyTests, dummyBatches, type Test, type Question } from "../../data/dummyData"
import { useRouter } from "expo-router"

export default function TestsScreen() {
  const { user } = useAuth()
  const router = useRouter()
  const [tests, setTests] = useState<Test[]>(dummyTests)
  const [modalVisible, setModalVisible] = useState(false)
  const [questionModalVisible, setQuestionModalVisible] = useState(false)
  const [editingTest, setEditingTest] = useState<Test | null>(null)
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([])
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    maxMarks: "",
    timeLimit: "",
    negativeMarking: false,
    batches: [] as string[],
  })
  const [questionForm, setQuestionForm] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
  })

  // Filter tests based on user role
  const getFilteredTests = () => {
    if (user?.role === "admin") {
      return tests
    } else if (user?.role === "teacher") {
      return tests.filter((test) => test.createdBy === user.id || test.createdBy === "teacher1")
    } else if (user?.role === "student") {
      return tests.filter((test) => test.batches.some((batchId) => user.batches?.includes(batchId)))
    }
    return []
  }

  const handleAddTest = () => {
    setEditingTest(null)
    setCurrentQuestions([])
    setFormData({
      title: "",
      description: "",
      maxMarks: "",
      timeLimit: "",
      negativeMarking: false,
      batches: [],
    })
    setModalVisible(true)
  }

  const handleEditTest = (test: Test) => {
    setEditingTest(test)
    setCurrentQuestions(test.questions)
    setFormData({
      title: test.title,
      description: test.description,
      maxMarks: test.maxMarks.toString(),
      timeLimit: test.timeLimit.toString(),
      negativeMarking: test.negativeMarking,
      batches: test.batches,
    })
    setModalVisible(true)
  }

  const handleSaveTest = () => {
    if (!formData.title || !formData.maxMarks || !formData.timeLimit) {
      Alert.alert("Error", "Please fill in all required fields")
      return
    }

    if (currentQuestions.length === 0) {
      Alert.alert("Error", "Please add at least one question")
      return
    }

    const testData = {
      title: formData.title,
      description: formData.description,
      maxMarks: Number.parseInt(formData.maxMarks),
      timeLimit: Number.parseInt(formData.timeLimit),
      negativeMarking: formData.negativeMarking,
      batches: formData.batches,
      questions: currentQuestions,
    }

    if (editingTest) {
      setTests((prev) => prev.map((test) => (test.id === editingTest.id ? { ...test, ...testData } : test)))
    } else {
      const newTest: Test = {
        id: `test${Date.now()}`,
        ...testData,
        createdAt: new Date().toISOString().split("T")[0],
        createdBy: user?.id || "admin",
      }
      setTests((prev) => [...prev, newTest])
    }

    setModalVisible(false)
  }

  const handleAddQuestion = () => {
    setQuestionForm({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
    })
    setQuestionModalVisible(true)
  }

  const handleSaveQuestion = () => {
    if (!questionForm.question || questionForm.options.some((opt) => !opt.trim())) {
      Alert.alert("Error", "Please fill in all question fields")
      return
    }

    const newQuestion: Question = {
      id: `q${Date.now()}`,
      ...questionForm,
    }

    setCurrentQuestions((prev) => [...prev, newQuestion])
    setQuestionModalVisible(false)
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

  const canCreateTest = user?.role === "admin" || user?.role === "teacher"

  const handleStartTest = (testId: string) => {
    router.push(`/test/${testId}`)
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{user?.role === "student" ? "My Tests" : "Test Management"}</Text>
        {canCreateTest && (
          <TouchableOpacity style={styles.addButton} onPress={handleAddTest}>
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content}>
        {getFilteredTests().map((test) => (
          <View key={test.id} style={styles.testCard}>
            <View style={styles.testInfo}>
              <Text style={styles.testTitle}>{test.title}</Text>
              <Text style={styles.testDescription}>{test.description}</Text>
              <View style={styles.testDetails}>
                <Text style={styles.testDetail}>
                  <Ionicons name="time" size={14} color="#64748B" /> {test.timeLimit} min
                </Text>
                <Text style={styles.testDetail}>
                  <Ionicons name="trophy" size={14} color="#64748B" /> {test.maxMarks} marks
                </Text>
                <Text style={styles.testDetail}>
                  <Ionicons name="help-circle" size={14} color="#64748B" /> {test.questions.length} questions
                </Text>
              </View>
              <View style={styles.batchTags}>
                {test.batches.map((batchId) => {
                  const batch = dummyBatches.find((b) => b.id === batchId)
                  return (
                    <View key={batchId} style={styles.batchTag}>
                      <Text style={styles.batchTagText}>{batch?.name}</Text>
                    </View>
                  )
                })}
              </View>
            </View>
            <View style={styles.testActions}>
              {user?.role === "student" ? (
                <TouchableOpacity style={styles.startButton} onPress={() => handleStartTest(test.id)}>
                  <Text style={styles.startButtonText}>Start</Text>
                </TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity style={styles.editButton} onPress={() => handleEditTest(test)}>
                    <Ionicons name="pencil" size={16} color="#4F46E5" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.viewButton}>
                    <Ionicons name="eye" size={16} color="#059669" />
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Test Creation/Edit Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingTest ? "Edit Test" : "Create Test"}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Test Title *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.title}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, title: text }))}
                  placeholder="Enter test title"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={formData.description}
                  onChangeText={(text) => setFormData((prev) => ({ ...prev, description: text }))}
                  placeholder="Enter test description"
                  multiline
                  numberOfLines={3}
                />
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                  <Text style={styles.inputLabel}>Max Marks *</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.maxMarks}
                    onChangeText={(text) => setFormData((prev) => ({ ...prev, maxMarks: text }))}
                    placeholder="100"
                    keyboardType="numeric"
                  />
                </View>
                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                  <Text style={styles.inputLabel}>Time Limit (min) *</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.timeLimit}
                    onChangeText={(text) => setFormData((prev) => ({ ...prev, timeLimit: text }))}
                    placeholder="60"
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={styles.switchGroup}>
                <Text style={styles.inputLabel}>Negative Marking</Text>
                <Switch
                  value={formData.negativeMarking}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, negativeMarking: value }))}
                />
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

              <View style={styles.questionsSection}>
                <View style={styles.questionHeader}>
                  <Text style={styles.inputLabel}>Questions ({currentQuestions.length})</Text>
                  <TouchableOpacity style={styles.addQuestionButton} onPress={handleAddQuestion}>
                    <Ionicons name="add" size={16} color="white" />
                    <Text style={styles.addQuestionText}>Add Question</Text>
                  </TouchableOpacity>
                </View>
                {currentQuestions.map((question, index) => (
                  <View key={question.id} style={styles.questionItem}>
                    <Text style={styles.questionText}>
                      {index + 1}. {question.question}
                    </Text>
                    <Text style={styles.correctAnswer}>Correct: {question.options[question.correctAnswer]}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveTest}>
                <Text style={styles.saveButtonText}>{editingTest ? "Update" : "Create"} Test</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Question Creation Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={questionModalVisible}
        onRequestClose={() => setQuestionModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Question</Text>
              <TouchableOpacity onPress={() => setQuestionModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Question *</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={questionForm.question}
                  onChangeText={(text) => setQuestionForm((prev) => ({ ...prev, question: text }))}
                  placeholder="Enter your question"
                  multiline
                  numberOfLines={3}
                />
              </View>

              <Text style={styles.inputLabel}>Options *</Text>
              {questionForm.options.map((option, index) => (
                <View key={index} style={styles.optionGroup}>
                  <TouchableOpacity
                    style={[styles.optionRadio, questionForm.correctAnswer === index && styles.optionRadioSelected]}
                    onPress={() => setQuestionForm((prev) => ({ ...prev, correctAnswer: index }))}
                  >
                    {questionForm.correctAnswer === index && <Ionicons name="checkmark" size={12} color="white" />}
                  </TouchableOpacity>
                  <TextInput
                    style={[styles.input, { flex: 1, marginLeft: 8 }]}
                    value={option}
                    onChangeText={(text) => {
                      const newOptions = [...questionForm.options]
                      newOptions[index] = text
                      setQuestionForm((prev) => ({ ...prev, options: newOptions }))
                    }}
                    placeholder={`Option ${index + 1}`}
                  />
                </View>
              ))}

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Explanation</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={questionForm.explanation}
                  onChangeText={(text) => setQuestionForm((prev) => ({ ...prev, explanation: text }))}
                  placeholder="Explain the correct answer"
                  multiline
                  numberOfLines={2}
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setQuestionModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveQuestion}>
                <Text style={styles.saveButtonText}>Add Question</Text>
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
  testCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  testInfo: {
    flex: 1,
  },
  testTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  testDescription: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },
  testDetails: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
    gap: 12,
  },
  testDetail: {
    fontSize: 12,
    color: "#64748B",
    flexDirection: "row",
    alignItems: "center",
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
  testActions: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  editButton: {
    padding: 8,
  },
  viewButton: {
    padding: 8,
  },
  startButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  startButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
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
  row: {
    flexDirection: "row",
  },
  switchGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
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
  questionsSection: {
    marginTop: 16,
  },
  questionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  addQuestionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#059669",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    gap: 4,
  },
  addQuestionText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  questionItem: {
    backgroundColor: "#F8FAFC",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  questionText: {
    fontSize: 14,
    color: "#1E293B",
    marginBottom: 4,
  },
  correctAnswer: {
    fontSize: 12,
    color: "#059669",
    fontWeight: "500",
  },
  optionGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  optionRadioSelected: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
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
