export interface Student {
  id: string
  name: string
  email: string
  batches: string[]
  createdAt: string
}

export interface Teacher {
  id: string
  name: string
  email: string
  subject: string
  batches: string[]
  createdAt: string
}

export interface Batch {
  id: string
  name: string
  description: string
  students: string[]
  teachers: string[]
  createdAt: string
}

export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface Test {
  id: string
  title: string
  description: string
  maxMarks: number
  timeLimit: number // in minutes
  negativeMarking: boolean
  questions: Question[]
  batches: string[]
  createdAt: string
  createdBy: string
}

export interface TestAttempt {
  id: string
  testId: string
  studentId: string
  answers: { [questionId: string]: number }
  score: number
  completedAt: string
  timeSpent: number // in seconds
}

export interface StudyMaterial {
  id: string
  title: string
  description: string
  type: "document" | "image" | "video"
  url: string
  batches: string[]
  uploadedBy: string
  createdAt: string
}

// Dummy data
export const dummyStudents: Student[] = [
  {
    id: "student1",
    name: "Alice Johnson",
    email: "alice@example.com",
    batches: ["batch1", "batch2"],
    createdAt: "2024-01-15",
  },
  {
    id: "student2",
    name: "Bob Smith",
    email: "bob@example.com",
    batches: ["batch1"],
    createdAt: "2024-01-16",
  },
  {
    id: "student3",
    name: "Carol Davis",
    email: "carol@example.com",
    batches: ["batch2"],
    createdAt: "2024-01-17",
  },
]

export const dummyTeachers: Teacher[] = [
  {
    id: "teacher1",
    name: "Dr. John Teacher",
    email: "john@siksha.com",
    subject: "Mathematics",
    batches: ["batch1", "batch2"],
    createdAt: "2024-01-10",
  },
  {
    id: "teacher2",
    name: "Prof. Sarah Wilson",
    email: "sarah@siksha.com",
    subject: "Physics",
    batches: ["batch2"],
    createdAt: "2024-01-11",
  },
]

export const dummyBatches: Batch[] = [
  {
    id: "batch1",
    name: "JEE Main 2024",
    description: "Preparation for JEE Main examination",
    students: ["student1", "student2"],
    teachers: ["teacher1"],
    createdAt: "2024-01-01",
  },
  {
    id: "batch2",
    name: "NEET 2024",
    description: "Medical entrance preparation",
    students: ["student1", "student3"],
    teachers: ["teacher1", "teacher2"],
    createdAt: "2024-01-02",
  },
]

export const dummyTests: Test[] = [
  {
    id: "test1",
    title: "Mathematics Mock Test 1",
    description: "Basic algebra and geometry",
    maxMarks: 100,
    timeLimit: 60,
    negativeMarking: true,
    batches: ["batch1"],
    createdAt: "2024-01-20",
    createdBy: "teacher1",
    questions: [
      {
        id: "q1",
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 1,
        explanation: "2 + 2 equals 4",
      },
      {
        id: "q2",
        question: "What is the square root of 16?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2,
        explanation: "Square root of 16 is 4",
      },
    ],
  },
  {
    id: "test2",
    title: "Physics Mock Test 1",
    description: "Mechanics and thermodynamics",
    maxMarks: 80,
    timeLimit: 45,
    negativeMarking: false,
    batches: ["batch2"],
    createdAt: "2024-01-21",
    createdBy: "teacher2",
    questions: [
      {
        id: "q3",
        question: "What is the unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        correctAnswer: 1,
        explanation: "Newton is the SI unit of force",
      },
    ],
  },
]

export const dummyTestAttempts: TestAttempt[] = [
  {
    id: "attempt1",
    testId: "test1",
    studentId: "student1",
    answers: { q1: 1, q2: 2 },
    score: 100,
    completedAt: "2024-01-22T10:30:00Z",
    timeSpent: 1800, // 30 minutes
  },
]

export const dummyStudyMaterials: StudyMaterial[] = [
  {
    id: "material1",
    title: "Algebra Basics",
    description: "Introduction to algebraic concepts",
    type: "document",
    url: "https://example.com/algebra.pdf",
    batches: ["batch1"],
    uploadedBy: "teacher1",
    createdAt: "2024-01-18",
  },
  {
    id: "material2",
    title: "Physics Formulas",
    description: "Important physics formulas",
    type: "image",
    url: "https://example.com/formulas.jpg",
    batches: ["batch2"],
    uploadedBy: "teacher2",
    createdAt: "2024-01-19",
  },
]
