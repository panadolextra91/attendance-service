import { ApiClient } from './client';
import { seed } from './seed';

async function testWorkflow() {
    console.log('🚀 Starting Workflow Test...');

    // 1. Run Seed to get data
    const seedData = await seed();
    if (!seedData) {
        console.error('Seed returned no data. Aborting.');
        return;
    }
    const { classId } = seedData;

    const teacherApi = new ApiClient();
    const studentApi = new ApiClient();
    const adminApi = new ApiClient();

    // Login
    console.log('\nLogging in users...');
    const teacherLogin = await teacherApi.post('/auth/login', { email: 'teacher1@school.com', password: '123' });
    teacherApi.setToken(teacherLogin.token);

    const studentLogin = await studentApi.post('/auth/login', { email: 'student1@school.com', password: '123' });
    const studentId = studentLogin.user.id;
    studentApi.setToken(studentLogin.token);

    const adminLogin = await adminApi.post('/auth/login', { email: 'admin@school.com', password: '123' });
    adminApi.setToken(adminLogin.token);

    // 2. Teacher Creates Attendance Session (Type: CODE)
    console.log('\n[Teacher] Creating Attendance Session...');
    const session = await teacherApi.post('/attendance/sessions', {
        classId: classId,
        type: 'CODE', // Static code for testing
        latitude: 10.762622, // Example coordinates
        longitude: 106.660172,
        radius: 100
    });
    console.log('✅ Session Created:', session.id, 'Code:', session.code);

    // 3. Student Check-in
    console.log('\n[Student] Checking In...');
    const checkin = await studentApi.post('/attendance/checkin', {
        sessionId: session.id,
        studentId: studentId,
        code: session.code,
        latitude: 10.762622, // Same match
        longitude: 106.660172
    });
    console.log('✅ Check-in Success:', checkin.status);

    // 4. Verify Record (Teacher/Admin view)
    console.log('\n[Admin] Verifying Records directly via attendance service...');
    // Note: We might not have a direct endpoint for "records by session" in Api Gateway exposed publicly,
    // but let's assume one exists or we check via Report.
    // Let's check session details if it includes records, or use a specific endpoint.
    // The Attendance Controller has: router.get('/sessions/:id/records', ...)

    const records = await teacherApi.get(`/attendance/sessions/${session.id}/records`);
    console.log('✅ Retrieved Records:', records.length);

    if (records.length > 0 && records[0].studentId === studentId) {
        console.log('🎉 Workflow Test PASSED! Student is present.');
    } else {
        console.error('❌ Workflow Test FAILED. Student record not found.');
    }
}

if (require.main === module) {
    testWorkflow();
}
