// Quick test to verify teacher dashboard endpoint is working
const http = require('http');

console.log('🧪 Testing Teacher Dashboard Endpoint...\n');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/teacher/students-progress',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log(`✅ Status Code: ${res.statusCode}\n`);
    
    if (res.statusCode === 200) {
      try {
        const json = JSON.parse(data);
        
        if (json.ok && Array.isArray(json.students)) {
          console.log(`✅ SUCCESS! Found ${json.students.length} students\n`);
          
          if (json.students.length > 0) {
            console.log('📊 Sample Student Data:\n');
            const sample = json.students[0];
            console.log(`   Name: ${sample.name}`);
            console.log(`   Phone: ${sample.phone}`);
            console.log(`   Grade: ${sample.grade}`);
            console.log(`   Overall Progress: ${sample.avgPercent}%`);
            console.log(`   Subjects: ${sample.subjects.length}`);
            console.log(`   Last Activity: ${sample.lastActivityAt}`);
            
            console.log('\n✅ Teacher Dashboard API is working correctly!');
            console.log('\n📝 Next Steps:');
            console.log('   1. Start frontend: npm run dev');
            console.log('   2. Open: http://localhost:3001/teacher/dashboard');
            console.log('   3. You should see the student progress table');
          } else {
            console.log('⚠️  No students found in database');
            console.log('\n💡 To add test data, run: node seedStudentData.js');
          }
        } else {
          console.log('❌ Invalid response format');
          console.log('Response:', JSON.stringify(json, null, 2));
        }
      } catch (e) {
        console.log('❌ Failed to parse JSON response');
        console.log('Error:', e.message);
        console.log('Response:', data);
      }
    } else {
      console.log('❌ Request failed with status:', res.statusCode);
      console.log('Response:', data);
    }
  });
});

req.on('error', (error) => {
  console.log('❌ Connection Error:', error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('   1. Make sure backend server is running: node server.js');
  console.log('   2. Check if port 5000 is available');
  console.log('   3. Verify MongoDB is connected');
});

req.end();
