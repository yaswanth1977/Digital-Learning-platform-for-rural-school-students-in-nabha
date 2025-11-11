# 🚀 Tatva Learning Platform - How It Works

## Overview
Tatva is a gamified learning platform designed for students in grades 5-8, with a separate portal for teachers to track student progress. The platform uses a space exploration theme to make learning engaging and fun.

---

## 🏗️ Architecture

### **Tech Stack**
- **Frontend**: Next.js 14 (React) with TypeScript
- **Backend**: Node.js with Express
- **Database**: MongoDB (Mongoose ODM)
- **Styling**: Tailwind CSS with custom animations
- **State Management**: React hooks and localStorage

### **Project Structure**
```
tatva-final-launch-main/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Main entry point (Student portal)
│   ├── teacher/                  # Teacher portal routes
│   │   ├── login/               # Teacher login page
│   │   ├── signup/              # Teacher signup page
│   │   └── dashboard/           # Teacher dashboard
│   └── student/                  # Student routes
├── components/                   # React components
│   ├── auth/                    # Authentication components
│   ├── screens/                 # Main app screens
│   ├── navigation/              # Navigation components
│   └── ui/                      # Reusable UI components
├── Backend/                      # Express server
│   ├── server.js                # Server entry point
│   ├── routes/                  # API routes
│   ├── models/                  # MongoDB models
│   └── keys.js                  # Database configuration
└── hooks/                        # Custom React hooks
```

---

## 🎯 User Flow

### **1. Student Portal** (Main App - `/`)

#### **A. Authentication Flow**
```
Landing Page → Role Selection → Student/Teacher
                                    ↓
                            Phone Number Entry
                                    ↓
                            OTP Verification
                                    ↓
                    Check if User Exists (API call)
                            ↙              ↘
                    Existing User      New User
                    (Login)            (Create Profile)
                            ↓              ↓
                    Fetch Latest       Enter Details:
                    User Data          - Name
                                      - Age
                                      - Grade
                                      - Language
                            ↓              ↓
                    Store in localStorage & Login
```

**Key Files:**
- `app/page.tsx` - Main entry point
- `components/auth/auth-screen.tsx` - Authentication UI
- Backend: `/check-user`, `/create-user`, `/getUser` endpoints

#### **B. Main Application Screens**

Once authenticated, students access 5 main screens via bottom navigation:

##### **1. Dashboard** (`components/screens/dashboard.tsx`)
- **Purpose**: Overview of student's learning journey
- **Features**:
  - Personalized greeting based on time of day
  - Stats cards showing Stars, Coins, Badges
  - Journey progress with visual progress bars
  - Quick actions: Continue Learning, Daily Mission
  - Recent achievements display
- **API Calls**:
  - `POST /daily_info` - Fetch daily stats (solved questions, streak)

##### **2. Subjects** (`components/screens/subjects.tsx`)
- **Purpose**: Browse and select subjects to learn
- **Features**:
  - Subject cards for Mathematics, Science, English
  - Progress tracking per subject
  - "Start Learning" buttons
  - Visual progress indicators
- **Flow**: Select Subject → Navigate to Quiz

##### **3. Quiz** (`components/screens/quiz.js`)
- **Purpose**: Interactive learning through questions
- **Features**:
  - Multiple choice questions
  - Real-time feedback (correct/incorrect)
  - Progress tracking within quiz
  - Rewards system (stars, coins, XP)
  - Chapter completion detection
- **API Calls**:
  - `POST /getQuestion` - Fetch questions for subject
  - `POST /updateuser` - Update progress after answering
  - `POST /completed` - Mark chapter as completed
  - `POST /update-user` - Update user stats

##### **4. Missions** (`components/screens/missions.tsx`)
- **Purpose**: Daily and weekly challenges
- **Features**:
  - Daily missions (solve 3 questions, etc.)
  - Weekly missions (complete chapters, etc.)
  - Special missions with bonus rewards
  - Mission progress tracking
  - Reward collection

##### **5. Progress** (`components/screens/progress.tsx`)
- **Purpose**: Detailed view of learning progress
- **Features**:
  - Subject-wise progress breakdown
  - Visual charts and graphs
  - Achievement timeline
  - Statistics overview
- **API Calls**:
  - `POST /progress` - Fetch subject-wise progress

##### **6. Profile** (`components/screens/profile.tsx`)
- **Purpose**: User settings and account management
- **Features**:
  - View/edit profile information
  - Language selection (English, Hindi, Marathi, Bengali)
  - Achievement showcase
  - Logout functionality
  - Theme preferences

---

### **2. Teacher Portal** (`/teacher/*`)

#### **A. Authentication**
```
/teacher/login → Enter Email & Password → Dashboard
                                              ↓
                                    /teacher/dashboard
```

**Features:**
- Email/password login
- Voice input for password (accessibility feature)
- Mock authentication (for demo)

#### **B. Teacher Dashboard** (`app/teacher/dashboard/page.tsx`)

**5 Main Tabs:**

##### **1. Dashboard Tab**
- **Stats Cards**:
  - Total students enrolled
  - Pending reviews count
- **Class Overview**:
  - List of active classes
  - Student count per class
  - Average scores
  - Recent topics
- **Students Progress Table**:
  - Student name, grade
  - Overall progress percentage
  - Last activity timestamp
- **API**: `GET /teacher/students-progress`

##### **2. Classes Tab**
- Create new classes
- View existing classes
- Navigate to class details
- Track class-specific metrics

##### **3. Reports Tab**
- Pending assignments/quizzes to grade
- Urgent vs. regular reviews
- Quick grading interface

##### **4. Feedback Tab**
- Submit suggestions/feedback
- Report issues
- Feature requests

##### **5. Settings Tab**
- Profile management
- Password change (with OTP verification)
- Language preferences
- Notification settings
- Logout

---

## 🗄️ Database Models

### **1. User Model** (`Backend/models/User.js`)
```javascript
{
  name: String,
  phone_no: String (unique),
  age: Number,
  grade: String,
  stars: Number (default: 0),
  coins: Number (default: 100),
  badges: [String],
  subject: [String] (default: ["M_Q","S_Q","E_Q"]),
  level: Number (default: 1),
  exp: Number (default: 0),
  language: String (default: 'en'),
  createdAt: Date,
  lastUpdated: Date
}
```

### **2. SubjectUser Model** (`Backend/models/subjectUser.js`)
```javascript
{
  subject: String (ref: Subject),
  phone: String,
  solved: Number (default: 0),
  correct: Number (default: 0),
  chapterCompleted: Boolean (default: false),
  lastUpdated: Date
}
```

### **3. Subject Model** (`Backend/models/Subjects.js`)
```javascript
{
  course_id: String (unique),
  name: String,
  total_question: Number,
  updated_at: Date
}
```

### **4. Question Model** (`Backend/models/Question.js`)
```javascript
{
  subjectId: String,
  question: String,
  options: [String],
  correctAnswer: Number,
  difficulty: String,
  // ... other fields
}
```

### **5. DailyStats Model** (`Backend/models/DailyStats.js`)
```javascript
{
  phoneNo: String,
  solved: Number,
  streak: Number,
  updated: Date
}
```

---

## 🔌 API Endpoints

### **Student Endpoints**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/check-user` | Check if user exists |
| POST | `/create-user` | Create new user account |
| POST | `/getUser` | Get user data by phone |
| POST | `/update-user` | Update user information |
| POST | `/getQuestion` | Fetch questions for subject |
| POST | `/updateuser` | Update progress after answering |
| POST | `/completed` | Mark chapter as completed |
| POST | `/progress` | Get subject-wise progress |
| POST | `/daily_info` | Get daily stats (streak, solved) |

### **Teacher Endpoints**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/teacher/students-progress` | Get all students' progress |
| GET | `/teacher/student/:phone_no/progress` | Get single student details |

---

## 🎮 Gamification System

### **Reward Mechanics**
- **Stars**: Earned for correct answers (10 stars per question)
- **Coins**: Currency for unlocking features (20 coins per question)
- **XP (Experience)**: Levels up the student (5 XP per question)
- **Badges**: Achievements for milestones
- **Streak**: Daily login/activity tracking

### **Progress Tracking**
1. **Question Level**: Track each answer
2. **Subject Level**: Progress per subject (Math, Science, English)
3. **Overall Level**: Combined progress across all subjects
4. **Daily Stats**: Questions solved today, current streak

---

## 🌐 Internationalization (i18n)

**Supported Languages:**
- English (en)
- Hindi (hi)
- Marathi (mr)
- Bengali (bn)

**Implementation:**
- Custom hook: `hooks/use-translation.ts`
- Translations stored in component or external files
- Language preference saved in user profile
- Real-time language switching

---

## 💾 Data Flow Example: Answering a Question

```
1. Student selects Subject → Navigate to Quiz
                                    ↓
2. Quiz Component loads → API: POST /getQuestion
                                    ↓
3. Backend fetches questions from Question collection
   Creates/Updates SubjectUser record
                                    ↓
4. Questions displayed → Student answers
                                    ↓
5. Check answer → Update UI with feedback
                                    ↓
6. API: POST /updateuser
   - Increment solved count in SubjectUser
   - Add stars, coins, XP to User
   - Update DailyStats (solved count, streak)
                                    ↓
7. If chapter complete → API: POST /completed
                                    ↓
8. Update localStorage with latest user data
                                    ↓
9. Show rewards animation → Next question
```

---

## 🔐 Authentication & Security

### **Student Authentication**
- Phone number based (OTP verification)
- Data stored in localStorage
- Sync with backend on login
- Conflict resolution (local vs. server data)

### **Teacher Authentication**
- Email/password based
- Token stored in localStorage
- Session management
- Logout clears all tokens

---

## 🎨 UI/UX Features

### **Space Theme**
- Rocket, planet, star animations
- Gradient backgrounds
- Floating particle effects
- Astronaut mascot companion

### **Responsive Design**
- Mobile-first approach
- Bottom navigation for easy thumb access
- Touch-friendly buttons
- Optimized for low-bandwidth environments

### **Accessibility**
- Voice input for passwords
- High contrast colors
- Clear typography
- Screen reader friendly

---

## 🚀 Running the Application

### **Prerequisites**
- Node.js (v14+)
- MongoDB (local or cloud)

### **Setup**
```bash
# 1. Install frontend dependencies
cd tatva-final-launch-main
npm install

# 2. Install backend dependencies
cd Backend
npm install

# 3. Configure database
# Edit Backend/keys.js with your MongoDB URL

# 4. Seed sample data (optional)
node Backend/seedSubjects.js
node Backend/seedStudentData.js

# 5. Start backend server
cd Backend
node server.js
# Server runs on http://localhost:5000

# 6. Start frontend (in new terminal)
cd tatva-final-launch-main
npm run dev
# App runs on http://localhost:3000 (or 3001)
```

### **Access Points**
- **Student Portal**: http://localhost:3001/
- **Teacher Portal**: http://localhost:3001/teacher/login

---

## 📊 Key Features Summary

### **For Students**
✅ Gamified learning experience  
✅ Multi-subject support (Math, Science, English)  
✅ Progress tracking and analytics  
✅ Daily missions and challenges  
✅ Rewards system (stars, coins, badges)  
✅ Multi-language support  
✅ Personalized dashboard  
✅ Achievement system  

### **For Teachers**
✅ Student progress monitoring  
✅ Class management  
✅ Performance analytics  
✅ Assignment tracking  
✅ Multi-class support  
✅ Detailed student reports  
✅ Feedback system  

---

## 🔄 State Management

### **Client-Side State**
- **React useState**: Component-level state
- **localStorage**: Persistent user data
- **useEffect**: Data fetching and sync

### **Server-Side State**
- **MongoDB**: Persistent database
- **Mongoose**: ODM for data modeling
- **Express sessions**: (can be added for auth)

---

## 🐛 Common Issues & Solutions

### **Issue: Student progress not showing**
**Solution**: Database needs to be seeded with sample data
```bash
node Backend/seedStudentData.js
```

### **Issue: Backend routes not working**
**Solution**: Ensure routes are defined before `module.exports = router`

### **Issue: Port already in use**
**Solution**: Next.js will auto-increment (3000 → 3001)

---

## 📝 Future Enhancements

- [ ] Real OTP integration (SMS/Email)
- [ ] Video lessons integration
- [ ] Peer-to-peer learning features
- [ ] Parent portal
- [ ] Advanced analytics dashboard
- [ ] AI-powered question recommendations
- [ ] Offline mode support
- [ ] Mobile app (React Native/Capacitor)

---

## 🤝 Contributing

This is an educational platform designed for low-bandwidth environments in India, focusing on accessibility and engagement for students in grades 5-8.

---

**Built with ❤️ for making education accessible and fun!**
