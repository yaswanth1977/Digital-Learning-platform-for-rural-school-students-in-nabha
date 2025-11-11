# 🏗️ Tatva Platform Architecture Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────┐              ┌──────────────────┐       │
│  │  Student Portal  │              │  Teacher Portal  │       │
│  │  (localhost:3001)│              │  (/teacher/*)    │       │
│  └────────┬─────────┘              └────────┬─────────┘       │
│           │                                  │                  │
└───────────┼──────────────────────────────────┼──────────────────┘
            │                                  │
            │                                  │
┌───────────┼──────────────────────────────────┼──────────────────┐
│           │      NEXT.JS FRONTEND            │                  │
│           │      (React Components)          │                  │
├───────────┼──────────────────────────────────┼──────────────────┤
│           │                                  │                  │
│  ┌────────▼─────────┐              ┌────────▼─────────┐       │
│  │ Auth Screen      │              │ Teacher Login    │       │
│  │ - Role Selection │              │ - Email/Password │       │
│  │ - Phone Entry    │              │ - Voice Input    │       │
│  │ - OTP Verify     │              └──────────────────┘       │
│  │ - Profile Create │                                          │
│  └────────┬─────────┘                                          │
│           │                                                     │
│  ┌────────▼─────────────────────────────────────┐             │
│  │         Main App (Student)                   │             │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐    │             │
│  │  │Dashboard │ │ Subjects │ │   Quiz   │    │             │
│  │  └──────────┘ └──────────┘ └──────────┘    │             │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐    │             │
│  │  │ Missions │ │ Progress │ │ Profile  │    │             │
│  │  └──────────┘ └──────────┘ └──────────┘    │             │
│  └──────────────────────────────────────────────┘             │
│                                                                 │
│  ┌──────────────────────────────────────────────┐             │
│  │      Teacher Dashboard                       │             │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐    │             │
│  │  │Dashboard │ │ Classes  │ │ Reports  │    │             │
│  │  └──────────┘ └──────────┘ └──────────┘    │             │
│  │  ┌──────────┐ ┌──────────┐                 │             │
│  │  │ Feedback │ │ Settings │                 │             │
│  │  └──────────┘ └──────────┘                 │             │
│  └──────────────────────────────────────────────┘             │
│                                                                 │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ HTTP/REST API
                          │
┌─────────────────────────▼───────────────────────────────────────┐
│                   BACKEND SERVER                                │
│                   (Express.js - Port 5000)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                    API Routes                            │ │
│  │                                                          │ │
│  │  Student Routes:                  Teacher Routes:       │ │
│  │  ├─ POST /check-user             ├─ GET /teacher/      │ │
│  │  ├─ POST /create-user            │   students-progress │ │
│  │  ├─ POST /getUser                ├─ GET /teacher/      │ │
│  │  ├─ POST /update-user            │   student/:phone/   │ │
│  │  ├─ POST /getQuestion            │   progress          │ │
│  │  ├─ POST /updateuser             └─────────────────────┘ │
│  │  ├─ POST /completed                                      │ │
│  │  ├─ POST /progress                                       │ │
│  │  └─ POST /daily_info                                     │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Mongoose ODM
                          │
┌─────────────────────────▼───────────────────────────────────────┐
│                    MONGODB DATABASE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │    Users     │  │ SubjectUsers │  │   Subjects   │        │
│  │              │  │              │  │              │        │
│  │ - phone_no   │  │ - phone      │  │ - course_id  │        │
│  │ - name       │  │ - subject    │  │ - name       │        │
│  │ - grade      │  │ - solved     │  │ - total_q    │        │
│  │ - stars      │  │ - correct    │  └──────────────┘        │
│  │ - coins      │  │ - completed  │                           │
│  │ - exp        │  └──────────────┘                           │
│  └──────────────┘                                              │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐                           │
│  │  Questions   │  │ DailyStats   │                           │
│  │              │  │              │                           │
│  │ - subjectId  │  │ - phoneNo    │                           │
│  │ - question   │  │ - solved     │                           │
│  │ - options    │  │ - streak     │                           │
│  │ - answer     │  │ - updated    │                           │
│  └──────────────┘  └──────────────┘                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Student Learning Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    STUDENT JOURNEY                              │
└─────────────────────────────────────────────────────────────────┘

1. AUTHENTICATION
   ┌──────────┐
   │  Start   │
   └────┬─────┘
        │
        ▼
   ┌──────────────┐
   │ Role: Student│
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │ Enter Phone  │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │  Enter OTP   │
   └────┬─────────┘
        │
        ▼
   ┌──────────────────────┐
   │ Check User Exists?   │
   └────┬────────┬─────────┘
        │        │
    Yes │        │ No
        │        │
        ▼        ▼
   ┌─────────┐ ┌──────────────┐
   │  Login  │ │Create Profile│
   └────┬────┘ └──────┬───────┘
        │             │
        └──────┬──────┘
               │
               ▼
        ┌──────────────┐
        │  Dashboard   │
        └──────────────┘

2. LEARNING CYCLE
   ┌──────────────┐
   │  Dashboard   │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │   Subjects   │ ← Browse available subjects
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │Select Subject│ (Math/Science/English)
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │  Start Quiz  │ ← Fetch questions from API
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │Answer Question│
   └────┬─────────┘
        │
        ▼
   ┌──────────────────┐
   │Check Answer      │
   │✓ Correct: +10⭐  │
   │✗ Wrong: Try again│
   └────┬─────────────┘
        │
        ▼
   ┌──────────────────┐
   │Update Progress   │
   │- Save to DB      │
   │- Update Stats    │
   │- Award Rewards   │
   └────┬─────────────┘
        │
        ▼
   ┌──────────────────┐
   │More Questions?   │
   └────┬────────┬────┘
        │        │
    Yes │        │ No
        │        │
        │        ▼
        │   ┌──────────────┐
        │   │Chapter Done! │
        │   │Show Rewards  │
        │   └──────────────┘
        │
        └──────┐
               │
               ▼
        ┌──────────────┐
        │Next Question │
        └──────────────┘

3. PROGRESS TRACKING
   ┌──────────────┐
   │  Dashboard   │ ← Daily stats, streak
   └──────────────┘
   
   ┌──────────────┐
   │  Progress    │ ← Subject-wise breakdown
   └──────────────┘
   
   ┌──────────────┐
   │  Missions    │ ← Daily/Weekly goals
   └──────────────┘
   
   ┌──────────────┐
   │  Profile     │ ← Achievements, badges
   └──────────────┘
```

---

## Teacher Dashboard Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    TEACHER JOURNEY                              │
└─────────────────────────────────────────────────────────────────┘

1. AUTHENTICATION
   ┌──────────┐
   │  Start   │
   └────┬─────┘
        │
        ▼
   ┌──────────────┐
   │ Role: Teacher│
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │ Enter Email  │
   │ & Password   │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │   Validate   │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │  Dashboard   │
   └──────────────┘

2. MONITORING STUDENTS
   ┌──────────────────┐
   │Teacher Dashboard │
   └────┬─────────────┘
        │
        ▼
   ┌──────────────────────────────┐
   │ View All Students Progress   │
   │ API: /teacher/students-      │
   │      progress                │
   └────┬─────────────────────────┘
        │
        ▼
   ┌──────────────────────────────┐
   │ Display Table:               │
   │ - Student Name               │
   │ - Grade                      │
   │ - Overall Progress %         │
   │ - Last Activity              │
   │ - Subject Breakdown          │
   └────┬─────────────────────────┘
        │
        ▼
   ┌──────────────────────────────┐
   │ Click Student → Details      │
   │ API: /teacher/student/       │
   │      :phone/progress         │
   └──────────────────────────────┘

3. CLASS MANAGEMENT
   ┌──────────────┐
   │   Classes    │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │Create Class  │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │ View Classes │
   └────┬─────────┘
        │
        ▼
   ┌──────────────┐
   │Track Progress│
   └──────────────┘
```

---

## Data Synchronization Flow

```
┌─────────────────────────────────────────────────────────────────┐
│              DATA SYNC: LOCAL ↔ SERVER                          │
└─────────────────────────────────────────────────────────────────┘

STUDENT ANSWERS QUESTION:

Frontend (React)                Backend (Express)           Database (MongoDB)
─────────────────               ──────────────────          ──────────────────

1. User clicks answer
   │
   ▼
2. Check if correct
   │
   ▼
3. Show feedback (UI)
   │
   ▼
4. POST /updateuser ────────────▶ 5. Receive request
   {                                  │
     phone_no: "123",                 ▼
     subjectId: "M_Q"            6. Find SubjectUser
   }                                  record
                                      │
                                      ▼
                                 7. Increment solved ────▶ 8. Update DB
                                    count                     SubjectUser:
                                      │                       - solved++
                                      ▼                       - lastUpdated
                                 9. Find User record
                                      │
                                      ▼
                                 10. Add rewards ─────────▶ 11. Update DB
                                     - stars += 10            User:
                                     - coins += 20            - stars
                                     - exp += 5               - coins
                                      │                       - exp
                                      ▼
                                 12. Update DailyStats ───▶ 13. Update DB
                                     - solved++               DailyStats:
                                     - streak check           - solved
                                      │                       - streak
                                      ▼
                                 14. Return updated
                                     user data
   ◀────────────────────────────
15. Receive response
   │
   ▼
16. Update localStorage
   │
   ▼
17. Update UI components
   │
   ▼
18. Show reward animation
```

---

## Component Hierarchy

```
App (page.tsx)
│
├─ AuthScreen
│  ├─ Role Selection
│  ├─ Phone Entry
│  ├─ OTP Verification
│  └─ Profile Creation
│
└─ MainApp (Authenticated)
   │
   ├─ BottomNavigation
   │  ├─ Dashboard Tab
   │  ├─ Subjects Tab
   │  ├─ Missions Tab
   │  ├─ Progress Tab
   │  └─ Profile Tab
   │
   ├─ AstronautMascot (Floating helper)
   │
   └─ Screen Components
      ├─ Dashboard
      │  ├─ Stats Cards (Stars, Coins, Badges)
      │  ├─ Progress Overview
      │  ├─ Quick Actions
      │  └─ Recent Achievements
      │
      ├─ Subjects
      │  ├─ Subject Cards
      │  ├─ Progress Indicators
      │  └─ Start Learning Buttons
      │
      ├─ Quiz
      │  ├─ Question Display
      │  ├─ Multiple Choice Options
      │  ├─ Progress Bar
      │  ├─ Timer
      │  └─ Feedback/Rewards
      │
      ├─ Missions
      │  ├─ Daily Missions
      │  ├─ Weekly Missions
      │  ├─ Special Missions
      │  └─ Rewards Display
      │
      ├─ Progress
      │  ├─ Overall Stats
      │  ├─ Subject Breakdown
      │  ├─ Charts/Graphs
      │  └─ Achievement Timeline
      │
      └─ Profile
         ├─ User Info
         ├─ Settings
         ├─ Language Selector
         ├─ Achievements
         └─ Logout
```

---

## API Request/Response Examples

### Student Login Flow
```
REQUEST: POST /check-user
{
  "phone_no": "9876543210"
}

RESPONSE:
{
  "exists": true,
  "userData": {
    "phoneNumber": "9876543210",
    "name": "Rahul Kumar",
    "age": 11,
    "grade": "5",
    "stars": 150,
    "coins": 250,
    "exp": 75,
    "level": 2,
    "badges": ["First Steps", "Math Explorer"],
    "language": "en"
  }
}
```

### Fetch Questions
```
REQUEST: POST /getQuestion
{
  "phone_no": "9876543210",
  "subjectId": "M_Q"
}

RESPONSE:
{
  "size": 5,
  "question": [
    {
      "question": "What is 2 + 2?",
      "options": ["3", "4", "5", "6"],
      "correctAnswer": 1
    },
    // ... more questions
  ],
  "ans": []
}
```

### Update Progress
```
REQUEST: POST /updateuser
{
  "phone_no": "9876543210",
  "subjectId": "M_Q"
}

RESPONSE:
{
  "message": "Answers updated successfully",
  "subjectUser": {
    "phone": "9876543210",
    "subject": "M_Q",
    "solved": 6
  },
  "user": {
    "phone_no": "9876543210",
    "stars": 160,
    "coins": 270,
    "exp": 80
  }
}
```

### Teacher Get Students
```
REQUEST: GET /teacher/students-progress

RESPONSE:
{
  "ok": true,
  "students": [
    {
      "phone": "9876543210",
      "name": "Rahul Kumar",
      "grade": "5",
      "avgPercent": 45,
      "lastActivityAt": "2025-11-10T15:30:00Z",
      "subjects": [
        {
          "subjectId": "M_Q",
          "subjectName": "Mathematics",
          "solved": 8,
          "total": 20,
          "percent": 40
        },
        // ... more subjects
      ]
    },
    // ... more students
  ]
}
```

---

This architecture supports a scalable, gamified learning platform with real-time progress tracking for both students and teachers!
