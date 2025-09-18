
import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Modal, Dimensions } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useAuth } from "../../contexts/AuthContext"
import { dummyTests, type Test } from "../../data/dummyData"

const { width } = Dimensions.get('window')

export default function TestScreen() {
  const { id } = useLocalSearchParams()
  const router = useRouter()
  const { user } = useAuth()

  const [test, setTest] = useState<Test | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{ [questionId: string]: number }>({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [isTestStarted, setIsTestStarted] = useState(false)
  const [isTestCompleted, setIsTestCompleted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [showSubmitModal, setShowSubmitModal] = useState(false)

  useEffect(() => {
    const foundTest = dummyTests.find((t) => t.id === id)
    if (foundTest) {
      setTest(foundTest)
      setTimeLeft(foundTest.timeLimit * 60) // Convert minutes to seconds
    }
  }, [id])

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isTestStarted && !isTestCompleted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleAutoSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [isTestStarted, isTestCompleted, timeLeft])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  const handleStartTest = () => {
    setIsTestStarted(true)
  }

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }))
  }

  const handleNextQuestion = () => {
    if (test && currentQuestionIndex < test.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  const handleQuestionJump = (index: number) => {
    setCurrentQuestionIndex(index)
  }

  const calculateScore = () => {
    if (!test) return 0

    let correctAnswers = 0
    let incorrectAnswers = 0

    test.questions.forEach((question) => {
      const userAnswer = answers[question.id]
      if (userAnswer !== undefined) {
        if (userAnswer === question.correctAnswer) {
          correctAnswers++
        } else {
          incorrectAnswers++
        }
      }
    })

    const marksPerQuestion = test.maxMarks / test.questions.length
    let totalScore = correctAnswers * marksPerQuestion

    if (test.negativeMarking) {
      totalScore -= incorrectAnswers * (marksPerQuestion * 0.25) // 25% negative marking
    }

    return Math.max(0, totalScore)
  }

  const handleSubmitTest = () => {
    setShowSubmitModal(true)
  }

  const confirmSubmit = () => {
    const finalScore = calculateScore()
    setScore(finalScore)
    setIsTestCompleted(true)
    setShowResults(true)
    setShowSubmitModal(false)
  }

  const handleAutoSubmit = () => {
    const finalScore = calculateScore()
    setScore(finalScore)
    setIsTestCompleted(true)
    setShowResults(true)
    Alert.alert("Time Up!", "Your test has been automatically submitted.")
  }

  const handleBackToDashboard = () => {
    router.back()
  }

  if (!test) {
    return (
      <View style={styles.container}>
        <Text>Test not found</Text>
      </View>
    )
  }

  if (showResults) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.resultsHeader}>
          <Ionicons name="checkmark-circle" size={64} color="#10B981" />
          <Text style={styles.resultsTitle}>Test Completed!</Text>
          <Text style={styles.resultsScore}>
            Your Score: {score.toFixed(1)} / {test.maxMarks}
          </Text>
          <Text style={styles.resultsPercentage}>{((score / test.maxMarks) * 100).toFixed(1)}%</Text>
        </View>

        <View style={styles.resultsContent}>
          <Text style={styles.sectionTitle}>Question Review</Text>
          {test.questions.map((question, index) => {
            const userAnswer = answers[question.id]
            const isCorrect = userAnswer === question.correctAnswer
            const wasAnswered = userAnswer !== undefined

            return (
              <View key={question.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.questionNumber}>Q{index + 1}</Text>
                  <View
                    style={[
                      styles.resultBadge,
                      !wasAnswered ? styles.notAnswered : isCorrect ? styles.correct : styles.incorrect,
                    ]}
                  >
                    <Ionicons
                      name={!wasAnswered ? "help-circle" : isCorrect ? "checkmark-circle" : "close-circle"}
                      size={16}
                      color="white"
                    />
                    <Text style={styles.resultBadgeText}>
                      {!wasAnswered ? "Not Answered" : isCorrect ? "Correct" : "Incorrect"}
                    </Text>
                  </View>
                </View>

                <Text style={styles.reviewQuestion}>{question.question}</Text>

                <View style={styles.reviewOptions}>
                  {question.options.map((option, optionIndex) => (
                    <View
                      key={optionIndex}
                      style={[
                        styles.reviewOption,
                        optionIndex === question.correctAnswer && styles.correctOption,
                        optionIndex === userAnswer && userAnswer !== question.correctAnswer && styles.incorrectOption,
                      ]}
                    >
                      <Text
                        style={[
                          styles.reviewOptionText,
                          optionIndex === question.correctAnswer && styles.correctOptionText,
                          optionIndex === userAnswer &&
                            userAnswer !== question.correctAnswer &&
                            styles.incorrectOptionText,
                        ]}
                      >
                        {String.fromCharCode(65 + optionIndex)}. {option}
                      </Text>
                      {optionIndex === question.correctAnswer && (
                        <Ionicons name="checkmark" size={16} color="#10B981" />
                      )}
                      {optionIndex === userAnswer && userAnswer !== question.correctAnswer && (
                        <Ionicons name="close" size={16} color="#EF4444" />
                      )}
                    </View>
                  ))}
                </View>

                {question.explanation && (
                  <View style={styles.explanation}>
                    <Text style={styles.explanationTitle}>Explanation:</Text>
                    <Text style={styles.explanationText}>{question.explanation}</Text>
                  </View>
                )}
              </View>
            )
          })}
        </View>

        <TouchableOpacity style={styles.backButton} onPress={handleBackToDashboard}>
          <Text style={styles.backButtonText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </ScrollView>
    )
  }

  if (!isTestStarted) {
    return (
      <View style={styles.container}>
        <View style={styles.testIntro}>
          <Text style={styles.testTitle}>{test.title}</Text>
          <Text style={styles.testDescription}>{test.description}</Text>

          <View style={styles.testInfo}>
            <View style={styles.infoItem}>
              <Ionicons name="time" size={20} color="#64748B" />
              <Text style={styles.infoText}>{test.timeLimit} minutes</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="help-circle" size={20} color="#64748B" />
              <Text style={styles.infoText}>{test.questions.length} questions</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="trophy" size={20} color="#64748B" />
              <Text style={styles.infoText}>{test.maxMarks} marks</Text>
            </View>
            {test.negativeMarking && (
              <View style={styles.infoItem}>
                <Ionicons name="warning" size={20} color="#F59E0B" />
                <Text style={styles.infoText}>Negative marking: -0.25</Text>
              </View>
            )}
          </View>

          <View style={styles.instructions}>
            <Text style={styles.instructionsTitle}>Instructions:</Text>
            <Text style={styles.instructionText}>• Read each question carefully</Text>
            <Text style={styles.instructionText}>• Select the best answer from the options</Text>
            <Text style={styles.instructionText}>• You can navigate between questions freely</Text>
            <Text style={styles.instructionText}>• Submit before time runs out</Text>
            {test.negativeMarking && <Text style={styles.instructionText}>• Wrong answers carry negative marks</Text>}
          </View>

          <TouchableOpacity style={styles.startButton} onPress={handleStartTest}>
            <Text style={styles.startButtonText}>Start Test</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  const currentQuestion = test.questions[currentQuestionIndex]
  const answeredCount = Object.keys(answers).length

  return (
    <View style={styles.container}>
      {/* Header with timer and progress */}
      <View style={styles.testHeader}>
        <View style={styles.headerLeft}>
          <View style={[styles.timerContainer, timeLeft < 300 && styles.timerWarningContainer]}>
            <Ionicons name="time" size={20} color={timeLeft < 300 ? "#EF4444" : "#4F46E5"} />
            <Text style={[styles.timer, timeLeft < 300 && styles.timerWarning]}>{formatTime(timeLeft)}</Text>
          </View>
          <View style={styles.progressContainer}>
            <Text style={styles.progress}>
              {currentQuestionIndex + 1} of {test.questions.length}
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${((currentQuestionIndex + 1) / test.questions.length) * 100}%` }
                ]} 
              />
            </View>
          </View>
        </View>
        <View style={styles.answeredCount}>
          <Ionicons name="checkmark-circle" size={16} color="#10B981" />
          <Text style={styles.answeredText}>{answeredCount} answered</Text>
        </View>
      </View>

      {/* Question navigation */}
      <View style={styles.questionNavContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.questionNav}>
          {test.questions.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.questionNavItem,
                index === currentQuestionIndex && styles.questionNavItemActive,
                answers[test.questions[index].id] !== undefined && styles.questionNavItemAnswered,
              ]}
              onPress={() => handleQuestionJump(index)}
            >
              <Text
                style={[
                  styles.questionNavText,
                  index === currentQuestionIndex && styles.questionNavTextActive,
                  answers[test.questions[index].id] !== undefined && styles.questionNavTextAnswered,
                ]}
              >
                {index + 1}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Question content */}
      <ScrollView style={styles.questionContent} showsVerticalScrollIndicator={false}>
        <View style={styles.questionCard}>
          <View style={styles.questionHeader}>
            <View style={styles.questionNumberBadge}>
              <Text style={styles.questionNumberText}>Q{currentQuestionIndex + 1}</Text>
            </View>
            <View style={styles.questionMarks}>
              <Ionicons name="trophy" size={16} color="#F59E0B" />
              <Text style={styles.marksText}>{(test.maxMarks / test.questions.length).toFixed(1)} marks</Text>
            </View>
          </View>
          
          <Text style={styles.questionText}>{currentQuestion.question}</Text>

          <View style={styles.options}>
            {currentQuestion.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.option, answers[currentQuestion.id] === index && styles.optionSelected]}
                onPress={() => handleAnswerSelect(currentQuestion.id, index)}
              >
                <View style={[styles.optionRadio, answers[currentQuestion.id] === index && styles.optionRadioSelected]}>
                  {answers[currentQuestion.id] === index && <Ionicons name="checkmark" size={12} color="white" />}
                </View>
                <Text style={[styles.optionText, answers[currentQuestion.id] === index && styles.optionTextSelected]}>
                  {String.fromCharCode(65 + index)}. {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Navigation buttons */}
      <View style={styles.navigationButtons}>
        <TouchableOpacity
          style={[styles.navButton, currentQuestionIndex === 0 && styles.navButtonDisabled]}
          onPress={handlePreviousQuestion}
          disabled={currentQuestionIndex === 0}
        >
          <Ionicons name="chevron-back" size={20} color={currentQuestionIndex === 0 ? "#94A3B8" : "#4F46E5"} />
          <Text style={[styles.navButtonText, currentQuestionIndex === 0 && styles.navButtonTextDisabled]}>
            Previous
          </Text>
        </TouchableOpacity>

        <View style={styles.answeredInfo}>
          <Text style={styles.answeredText}>
            {answeredCount} / {test.questions.length} answered
          </Text>
        </View>

        {currentQuestionIndex === test.questions.length - 1 ? (
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmitTest}>
            <Text style={styles.submitButtonText}>Submit Test</Text>
            <Ionicons name="checkmark" size={20} color="white" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.navButton} onPress={handleNextQuestion}>
            <Text style={styles.navButtonText}>Next</Text>
            <Ionicons name="chevron-forward" size={20} color="#4F46E5" />
          </TouchableOpacity>
        )}
      </View>

      {/* Submit confirmation modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showSubmitModal}
        onRequestClose={() => setShowSubmitModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Submit Test?</Text>
            <Text style={styles.modalText}>
              You have answered {answeredCount} out of {test.questions.length} questions.
            </Text>
            <Text style={styles.modalText}>Are you sure you want to submit your test?</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancelButton} onPress={() => setShowSubmitModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSubmitButton} onPress={confirmSubmit}>
                <Text style={styles.modalSubmitText}>Submit</Text>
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
  testIntro: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    justifyContent: "center",
  },
  testTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E293B",
    textAlign: "center",
    marginBottom: 8,
  },
  testDescription: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 32,
  },
  testInfo: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  infoText: {
    fontSize: 16,
    color: "#1E293B",
  },
  instructions: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 12,
  },
  instructionText: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 8,
    lineHeight: 20,
  },
  startButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
  },
  testHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  headerLeft: {
    flex: 1,
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 8,
  },
  timerWarningContainer: {
    backgroundColor: "#FEF2F2",
  },
  timer: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
    marginLeft: 6,
  },
  timerWarning: {
    color: "#EF4444",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  progress: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "500",
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F46E5",
    borderRadius: 2,
  },
  answeredCount: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  answeredText: {
    fontSize: 12,
    color: "#059669",
    fontWeight: "500",
  },
  questionNavContainer: {
    backgroundColor: "white",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  questionNav: {
    paddingHorizontal: 16,
  },
  questionNavItem: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  questionNavItemActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  questionNavItemAnswered: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  questionNavText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#64748B",
  },
  questionNavTextActive: {
    color: "white",
  },
  questionNavTextAnswered: {
    color: "white",
  },
  questionContent: {
    flex: 1,
    padding: 20,
  },
  questionCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  questionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  questionNumberBadge: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  questionNumberText: {
    fontSize: 14,
    fontWeight: "600",
    color: "white",
  },
  questionMarks: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  marksText: {
    fontSize: 12,
    color: "#D97706",
    fontWeight: "500",
  },
  questionText: {
    fontSize: 18,
    color: "#1E293B",
    lineHeight: 28,
    marginBottom: 24,
    fontWeight: "500",
  },
  options: {
    gap: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  optionSelected: {
    backgroundColor: "#EEF2FF",
    borderColor: "#4F46E5",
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
  optionText: {
    fontSize: 16,
    color: "#1E293B",
    flex: 1,
  },
  optionTextSelected: {
    color: "#4F46E5",
    fontWeight: "500",
  },
  navigationButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    fontSize: 16,
    color: "#4F46E5",
    fontWeight: "500",
  },
  navButtonTextDisabled: {
    color: "#94A3B8",
  },
  answeredInfo: {
    alignItems: "center",
  },
  answeredText: {
    fontSize: 14,
    color: "#64748B",
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#10B981",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  submitButtonText: {
    fontSize: 16,
    color: "white",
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
    padding: 24,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 12,
  },
  modalText: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  modalCancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  modalCancelText: {
    fontSize: 16,
    color: "#64748B",
  },
  modalSubmitButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: "#10B981",
  },
  modalSubmitText: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
  resultsHeader: {
    alignItems: "center",
    padding: 40,
    paddingTop: 80,
    backgroundColor: "white",
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 16,
    marginBottom: 8,
  },
  resultsScore: {
    fontSize: 20,
    color: "#64748B",
    marginBottom: 4,
  },
  resultsPercentage: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#10B981",
  },
  resultsContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 16,
  },
  reviewCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4F46E5",
  },
  resultBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  correct: {
    backgroundColor: "#10B981",
  },
  incorrect: {
    backgroundColor: "#EF4444",
  },
  notAnswered: {
    backgroundColor: "#64748B",
  },
  resultBadgeText: {
    fontSize: 12,
    color: "white",
    fontWeight: "500",
  },
  reviewQuestion: {
    fontSize: 16,
    color: "#1E293B",
    marginBottom: 12,
    lineHeight: 22,
  },
  reviewOptions: {
    gap: 8,
  },
  reviewOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#F8FAFC",
  },
  correctOption: {
    backgroundColor: "#DCFCE7",
    borderWidth: 1,
    borderColor: "#10B981",
  },
  incorrectOption: {
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#EF4444",
  },
  reviewOptionText: {
    fontSize: 14,
    color: "#1E293B",
    flex: 1,
  },
  correctOptionText: {
    color: "#065F46",
    fontWeight: "500",
  },
  incorrectOptionText: {
    color: "#991B1B",
    fontWeight: "500",
  },
  explanation: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#F0F9FF",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#0EA5E9",
  },
  explanationTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0C4A6E",
    marginBottom: 4,
  },
  explanationText: {
    fontSize: 14,
    color: "#0C4A6E",
    lineHeight: 20,
  },
  backButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    margin: 20,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
})
