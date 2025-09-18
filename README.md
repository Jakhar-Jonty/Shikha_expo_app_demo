# Siksha Academy - Educational Institute Mobile App

A comprehensive mobile application built with Expo (React Native) for educational institutes, featuring role-based access for Admins, Teachers, and Students.

## Features

### Admin Features
- **Dashboard**: Overview with statistics and quick actions
- **Student Management**: Add, edit, delete students and assign to batches
- **Teacher Management**: Manage teachers and assign to batches
- **Batch Management**: Create and manage student batches
- **Test Management**: Create MCQ tests with questions and assign to batches
- **Study Materials**: Upload and manage educational content
- **Reports & Analytics**: View test results and student performance

### Teacher Features
- **Dashboard**: Access to assigned batches and teaching statistics
- **Test Creation**: Create and manage tests for assigned batches
- **Study Materials**: Upload materials for assigned batches
- **Student Results**: View test results for students in their batches

### Student Features
- **Dashboard**: View batches, upcoming tests, and performance stats
- **Test Taking**: Complete tests with timer, navigation, and auto-submit
- **Test Results**: View detailed results with explanations
- **Study Materials**: Access educational content from their batches
- **Performance Tracking**: View test history and achievements

## Technical Stack

- **Framework**: Expo (React Native)
- **Navigation**: Expo Router
- **Language**: TypeScript
- **UI Components**: React Native with custom styling
- **Icons**: Expo Vector Icons
- **State Management**: React Context API
- **Authentication**: Mock authentication with role switching

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd siksha-academy
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npx expo start
\`\`\`

4. Run on your preferred platform:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app on your device

## Demo Accounts

The app includes demo accounts for testing:

- **Admin**: admin@siksha.com / password
- **Teacher**: teacher@siksha.com / password  
- **Student**: student@siksha.com / password

You can also use the role switching feature in the app for quick demo purposes.

## Project Structure

\`\`\`
siksha-academy/
├── app/                    # App screens and navigation
│   ├── (tabs)/            # Tab-based screens
│   ├── test/              # Test taking screens
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Splash screen
│   └── login.tsx          # Login screen
├── contexts/              # React Context providers
├── data/                  # Dummy data and types
├── assets/                # Images and icons
└── README.md
\`\`\`

## Key Features Implementation

### Authentication System
- Role-based access control (Admin, Teacher, Student)
- Mock authentication with demo accounts
- Role switching for demonstration purposes

### Test Taking Flow
- Timer-based test execution
- Question navigation (next/previous/jump)
- Auto-submit when time expires
- Detailed results with explanations
- Negative marking support

### Responsive Design
- Mobile-first design approach
- Consistent UI across different screen sizes
- Intuitive navigation and user experience

### Data Management
- TypeScript interfaces for type safety
- Dummy data for demonstration
- State management with React Context

## Customization

### Adding New Features
1. Define TypeScript interfaces in `data/dummyData.ts`
2. Create new screens in the `app/` directory
3. Update navigation in `_layout.tsx` files
4. Add dummy data for testing

### Styling
- All styles are defined using StyleSheet.create()
- Consistent color scheme and typography
- Responsive design patterns

### Backend Integration
To connect with a real backend:
1. Replace dummy data with API calls
2. Implement proper authentication
3. Add error handling and loading states
4. Update TypeScript interfaces as needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
