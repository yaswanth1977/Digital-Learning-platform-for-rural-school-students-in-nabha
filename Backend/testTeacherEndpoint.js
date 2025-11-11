const mongoose = require('mongoose');
const { mongoUrl } = require('./keys');

// Import models
require('./models/User');
require('./models/subjectUser');
require('./models/Subjects');

const User = mongoose.model('User');
const subjectUser = mongoose.model('subjectUser');
const Subject = mongoose.model('Subject');

async function testEndpoint() {
  try {
    await mongoose.connect(mongoUrl);
    console.log('✅ Connected to MongoDB');

    // Check if we have users
    const userCount = await User.countDocuments();
    console.log(`\n📊 Total users in database: ${userCount}`);

    if (userCount > 0) {
      const sampleUsers = await User.find().limit(3);
      console.log('\n👥 Sample users:');
      sampleUsers.forEach(u => {
        console.log(`  - ${u.name} (${u.phone_no}) - Grade ${u.grade}`);
      });
    }

    // Check if we have subject progress
    const progressCount = await subjectUser.countDocuments();
    console.log(`\n📈 Total progress records: ${progressCount}`);

    if (progressCount > 0) {
      const sampleProgress = await subjectUser.find().limit(3);
      console.log('\n📝 Sample progress records:');
      sampleProgress.forEach(p => {
        console.log(`  - Phone: ${p.phone}, Subject: ${p.subject}, Solved: ${p.solved}, Correct: ${p.correct || 0}`);
      });
    }

    // Check subjects
    const subjectCount = await Subject.countDocuments();
    console.log(`\n📚 Total subjects: ${subjectCount}`);

    if (subjectCount > 0) {
      const subjects = await Subject.find().limit(3);
      console.log('\n📖 Sample subjects:');
      subjects.forEach(s => {
        console.log(`  - ${s.name} (${s.course_id}) - ${s.total_question} questions`);
      });
    }

    // Now test the aggregation pipeline
    console.log('\n🔍 Testing aggregation pipeline...');
    
    const pipeline = [
      { $match: {} },
      {
        $lookup: {
          from: 'users',
          localField: 'phone',
          foreignField: 'phone_no',
          as: 'user'
        }
      },
      { $unwind: { path: '$user', preserveNullAndEmptyArrays: false } },
      {
        $lookup: {
          from: 'subjects',
          localField: 'subject',
          foreignField: 'course_id',
          as: 'subjectDoc'
        }
      },
      { $unwind: { path: '$subjectDoc', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          phone: 1,
          studentName: '$user.name',
          grade: '$user.grade',
          subjectId: { $ifNull: ['$subjectDoc.course_id', '$subject'] },
          subjectName: { $ifNull: ['$subjectDoc.name', '$subject'] },
          solved: { $ifNull: ['$solved', 0] },
          correct: { $ifNull: ['$correct', 0] },
          total: { $ifNull: ['$subjectDoc.total_question', 0] },
          chapterCompleted: { $ifNull: ['$chapterCompleted', false] },
          lastUpdated: { $ifNull: ['$lastUpdated', new Date()] },
          percent: {
            $cond: [
              { $and: [
                { $gt: [{ $ifNull: ['$subjectDoc.total_question', 0] }, 0] },
                { $gt: [{ $ifNull: ['$solved', 0] }, 0] }
              ]},
              { $round: [{ $multiply: [{ $divide: [{ $ifNull: ['$solved', 0] }, '$subjectDoc.total_question'] }, 100] }, 0] },
              0
            ]
          }
        }
      },
      {
        $group: {
          _id: '$phone',
          phone: { $first: '$phone' },
          name: { $first: '$studentName' },
          grade: { $first: '$grade' },
          subjects: {
            $push: {
              subjectId: '$subjectId',
              subjectName: '$subjectName',
              solved: '$solved',
              correct: '$correct',
              total: '$total',
              percent: '$percent',
              chapterCompleted: '$chapterCompleted',
              lastUpdated: '$lastUpdated'
            }
          },
          avgPercent: { $avg: '$percent' },
          lastActivityAt: { $max: '$lastUpdated' }
        }
      },
      { $addFields: { avgPercent: { $round: [{ $ifNull: ['$avgPercent', 0] }, 0] } } },
      { $sort: { name: 1 } }
    ];

    const data = await subjectUser.aggregate(pipeline);
    console.log(`\n✅ Aggregation returned ${data.length} students`);
    
    if (data.length > 0) {
      console.log('\n👨‍🎓 Student Progress Data:');
      data.forEach(student => {
        console.log(`\n  ${student.name} (${student.phone}) - Grade ${student.grade}`);
        console.log(`    Overall Progress: ${student.avgPercent}%`);
        console.log(`    Last Activity: ${student.lastActivityAt}`);
        console.log(`    Subjects:`);
        student.subjects.forEach(subj => {
          console.log(`      - ${subj.subjectName}: ${subj.solved}/${subj.total} (${subj.percent}%) - Correct: ${subj.correct}`);
        });
      });
    } else {
      console.log('\n⚠️  No student progress data found!');
      console.log('\n💡 To add test data, run: node seedStudentData.js');
    }

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed.');
  }
}

testEndpoint();
