const mongoose = require('mongoose');
const { mongoUrl } = require('./keys');

// Import models
require('./models/User');
require('./models/subjectUser');
require('./models/Subjects');

const User = mongoose.model('User');
const subjectUser = mongoose.model('subjectUser');
const Subject = mongoose.model('Subject');

// Sample student data
const sampleStudents = [
  {
    name: 'Rahul Kumar',
    phone_no: '9876543210',
    age: 11,
    grade: '5',
    stars: 150,
    coins: 250,
    badges: ['First Steps', 'Math Explorer'],
    exp: 75,
    level: 2
  },
  {
    name: 'Priya Sharma',
    phone_no: '9876543211',
    age: 12,
    grade: '6',
    stars: 200,
    coins: 300,
    badges: ['Science Star', 'Quick Learner'],
    exp: 120,
    level: 3
  },
  {
    name: 'Amit Patel',
    phone_no: '9876543212',
    age: 11,
    grade: '5',
    stars: 100,
    coins: 180,
    badges: ['Beginner'],
    exp: 50,
    level: 1
  },
  {
    name: 'Sneha Reddy',
    phone_no: '9876543213',
    age: 13,
    grade: '7',
    stars: 250,
    coins: 400,
    badges: ['Math Master', 'Science Expert', 'Top Performer'],
    exp: 180,
    level: 4
  }
];

// Sample subject progress data
const sampleProgress = [
  // Rahul's progress
  { phone: '9876543210', subject: 'M_Q', solved: 8, correct: 7 },
  { phone: '9876543210', subject: 'S_Q', solved: 5, correct: 4 },
  { phone: '9876543210', subject: 'E_Q', solved: 3, correct: 3 },
  
  // Priya's progress
  { phone: '9876543211', subject: 'M_Q', solved: 12, correct: 11 },
  { phone: '9876543211', subject: 'S_Q', solved: 10, correct: 9 },
  { phone: '9876543211', subject: 'E_Q', solved: 8, correct: 7 },
  
  // Amit's progress
  { phone: '9876543212', subject: 'M_Q', solved: 5, correct: 4 },
  { phone: '9876543212', subject: 'S_Q', solved: 4, correct: 3 },
  { phone: '9876543212', subject: 'E_Q', solved: 2, correct: 2 },
  
  // Sneha's progress
  { phone: '9876543213', subject: 'M_Q', solved: 15, correct: 14, chapterCompleted: true },
  { phone: '9876543213', subject: 'S_Q', solved: 14, correct: 13 },
  { phone: '9876543213', subject: 'E_Q', solved: 12, correct: 11 }
];

async function seedData() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB!');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing sample data...');
    await User.deleteMany({ phone_no: { $in: sampleStudents.map(s => s.phone_no) } });
    await subjectUser.deleteMany({ phone: { $in: sampleStudents.map(s => s.phone_no) } });

    // Insert students
    console.log('Inserting sample students...');
    for (const student of sampleStudents) {
      const existingStudent = await User.findOne({ phone_no: student.phone_no });
      if (!existingStudent) {
        await User.create(student);
        console.log(`✓ Created student: ${student.name}`);
      } else {
        console.log(`- Student already exists: ${student.name}`);
      }
    }

    // Insert progress data
    console.log('\nInserting student progress data...');
    for (const progress of sampleProgress) {
      const existing = await subjectUser.findOne({ 
        phone: progress.phone, 
        subject: progress.subject 
      });
      
      if (!existing) {
        await subjectUser.create({
          ...progress,
          lastUpdated: new Date()
        });
        console.log(`✓ Created progress for ${progress.phone} - ${progress.subject}`);
      } else {
        await subjectUser.updateOne(
          { phone: progress.phone, subject: progress.subject },
          { 
            $set: { 
              solved: progress.solved, 
              correct: progress.correct,
              chapterCompleted: progress.chapterCompleted || false,
              lastUpdated: new Date()
            } 
          }
        );
        console.log(`✓ Updated progress for ${progress.phone} - ${progress.subject}`);
      }
    }

    console.log('\n✅ Sample data seeded successfully!');
    console.log('\nSummary:');
    console.log(`- ${sampleStudents.length} students added`);
    console.log(`- ${sampleProgress.length} progress records added`);
    console.log('\nYou can now view the student progress in the teacher dashboard!');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed.');
  }
}

// Run the seed function
seedData();
