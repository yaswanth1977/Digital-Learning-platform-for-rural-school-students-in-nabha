# Teacher Dashboard Troubleshooting Guide

## ✅ Verification Steps

### Step 1: Verify Backend is Running

```bash
cd Backend
node server.js
```

You should see:
```
Server running on http://localhost:5000
yeah
```

### Step 2: Test Database Connection

Run the test script to verify data exists:

```bash
cd Backend
node testTeacherEndpoint.js
```

**Expected output:**
- ✅ Connected to MongoDB
- Shows number of users, progress records, and subjects
- Shows aggregated student progress data

**If you see "No student progress data found":**
```bash
node seedStudentData.js
```

### Step 3: Test API Endpoint Directly

Open `test-teacher-api.html` in your browser:
```
file:///d:/tatva-final-launch-main/tatva-final-launch-main/test-teacher-api.html
```

This will test the `/teacher/students-progress` endpoint and show:
- ✅ If the API is accessible
- ✅ Student data in a formatted table
- ✅ Raw JSON response

### Step 4: Start Frontend

```bash
npm run dev
```

The app will start on `http://localhost:3000` or `http://localhost:3001`

### Step 5: Access Teacher Dashboard

Navigate to: `http://localhost:3001/teacher/dashboard`

## 🐛 Common Issues and Solutions

### Issue 1: "No students found" message

**Cause:** Database is empty or has no progress data

**Solution:**
```bash
cd Backend
node seedStudentData.js
```

This will add sample students with progress data.

### Issue 2: CORS Error in Browser Console

**Error:** `Access to fetch at 'http://localhost:5000/teacher/students-progress' from origin 'http://localhost:3001' has been blocked by CORS policy`

**Solution:** CORS is already enabled in `Backend/server.js`. If you still see this error:

1. Check if backend is running
2. Restart the backend server
3. Clear browser cache

### Issue 3: "Failed to fetch" or Network Error

**Possible Causes:**
1. Backend server not running
2. Wrong port number
3. Firewall blocking connection

**Solution:**
1. Verify backend is running on port 5000
2. Check `app/teacher/dashboard/page.tsx` line 634 - should be `http://localhost:5000`
3. Test endpoint with curl:
   ```bash
   curl http://localhost:5000/teacher/students-progress
   ```

### Issue 4: MongoDB Connection Error

**Error:** `MongooseError: connect ECONNREFUSED`

**Solution:**
1. Make sure MongoDB is running
2. Check `Backend/keys.js` for correct MongoDB URL
3. If using MongoDB Atlas, check network access settings

### Issue 5: Students Show 0% Progress

**Cause:** Students haven't answered questions yet, or `isCorrect` parameter not being sent

**Solution:**
1. Have students answer quiz questions through the app
2. Verify `components/screens/quiz.js` is sending `isCorrect` parameter (line 392)
3. Check backend logs to see if updates are being received

### Issue 6: Loading Forever

**Cause:** API request hanging or failing silently

**Solution:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for error messages
4. Check Network tab to see if request is being made
5. Verify the fetch URL is correct

## 🔍 Debugging Checklist

### Backend Debugging

1. **Check server logs:**
   - Look for "Fetching student progress" message
   - Look for "Found X students with progress data"
   - Check for any error messages

2. **Test endpoint manually:**
   ```bash
   curl http://localhost:5000/teacher/students-progress
   ```

3. **Check database directly:**
   ```bash
   node Backend/testTeacherEndpoint.js
   ```

### Frontend Debugging

1. **Open Browser DevTools (F12)**

2. **Check Console for logs:**
   - "Fetching student progress from: http://localhost:5000/teacher/students-progress"
   - "Students data received: {ok: true, students: [...]}"
   - "Loaded X students"

3. **Check Network tab:**
   - Look for request to `/teacher/students-progress`
   - Check response status (should be 200)
   - View response data

4. **React DevTools:**
   - Check `students` state in DashboardPage component
   - Should be an array of student objects

## 📊 Expected Data Structure

### API Response Format:
```json
{
  "ok": true,
  "students": [
    {
      "phone": "9876543210",
      "name": "Rahul Kumar",
      "grade": "5",
      "subjects": [
        {
          "subjectId": "M_Q",
          "subjectName": "Mathematics",
          "solved": 8,
          "correct": 7,
          "total": 20,
          "percent": 40,
          "chapterCompleted": false,
          "lastUpdated": "2025-11-10T15:56:47.000Z"
        }
      ],
      "avgPercent": 27,
      "lastActivityAt": "2025-11-10T15:56:47.000Z"
    }
  ]
}
```

### Student Progress Display:
- **Name:** Student's full name
- **Grade:** Grade level (5, 6, 7, etc.)
- **Subjects:** List of subjects with solved/total questions
- **Overall Progress:** Average percentage across all subjects
- **Last Activity:** Timestamp of last question answered

## 🔧 Quick Fixes

### Reset Everything:

```bash
# Stop all servers (Ctrl+C)

# Restart backend
cd Backend
node server.js

# In another terminal, restart frontend
cd ..
npm run dev
```

### Clear Browser Cache:
1. Open DevTools (F12)
2. Right-click on refresh button
3. Select "Empty Cache and Hard Reload"

### Verify All Files Are Saved:
- `Backend/routes/auth.js` - Updated endpoints
- `app/teacher/dashboard/page.tsx` - Updated fetch logic
- `components/screens/quiz.js` - Sends isCorrect parameter

## 📝 Testing Flow

### Complete Test Procedure:

1. **Start Backend:**
   ```bash
   cd Backend
   node server.js
   ```

2. **Verify Data Exists:**
   ```bash
   node testTeacherEndpoint.js
   ```
   Should show 22 students with progress

3. **Test API Directly:**
   Open `test-teacher-api.html` in browser
   Should show student table

4. **Start Frontend:**
   ```bash
   npm run dev
   ```

5. **Open Teacher Dashboard:**
   Navigate to `http://localhost:3001/teacher/dashboard`

6. **Verify Display:**
   - Should see "Students Progress" section
   - Table with student names, grades, subjects
   - Progress bars showing percentages
   - Last activity timestamps

7. **Test Student Side:**
   - Have a student answer quiz questions
   - Check if progress updates in teacher dashboard
   - Verify correct answers are tracked separately

## 🎯 Success Criteria

✅ Backend server running on port 5000
✅ MongoDB connected successfully
✅ Test script shows student data
✅ API endpoint returns JSON with students array
✅ Frontend loads without errors
✅ Teacher dashboard displays student table
✅ Progress bars show correct percentages
✅ Last activity timestamps are displayed
✅ Subject-wise progress is visible

## 📞 Still Having Issues?

If you've tried all the above and still have issues:

1. **Check the logs:**
   - Backend console output
   - Browser console (F12)
   - Network tab in DevTools

2. **Verify versions:**
   ```bash
   node --version  # Should be v14 or higher
   npm --version   # Should be v6 or higher
   ```

3. **Check file modifications:**
   - Ensure all edits were saved
   - No syntax errors in modified files

4. **Test with curl:**
   ```bash
   curl -X GET http://localhost:5000/teacher/students-progress
   ```

5. **Check MongoDB:**
   - Ensure MongoDB is running
   - Verify connection string in `Backend/keys.js`
   - Check if collections exist: `users`, `subjectusers`, `subjects`
