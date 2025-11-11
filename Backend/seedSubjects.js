const mongoose = require('mongoose');
const { mongoUrl } = require('./keys');

// Import models
require('./models/Subjects');

const Subject = mongoose.model('Subject');

// Sample subjects data
const sampleSubjects = [
  {
    course_id: 'M_Q',
    name: 'Mathematics',
    total_question: 20
  },
  {
    course_id: 'S_Q',
    name: 'Science',
    total_question: 20
  },
  {
    course_id: 'E_Q',
    name: 'English',
    total_question: 20
  }
];

async function seedSubjects() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUrl);
    console.log('Connected to MongoDB!');

    console.log('Inserting subjects...');
    for (const subject of sampleSubjects) {
      const existing = await Subject.findOne({ course_id: subject.course_id });
      if (!existing) {
        await Subject.create(subject);
        console.log(`✓ Created subject: ${subject.name} (${subject.course_id})`);
      } else {
        await Subject.updateOne(
          { course_id: subject.course_id },
          { $set: { name: subject.name, total_question: subject.total_question } }
        );
        console.log(`✓ Updated subject: ${subject.name} (${subject.course_id})`);
      }
    }

    console.log('\n✅ Subjects seeded successfully!');

  } catch (error) {
    console.error('❌ Error seeding subjects:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed.');
  }
}

// Run the seed function
seedSubjects();
