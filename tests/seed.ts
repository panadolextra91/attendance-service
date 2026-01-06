import { ApiClient } from './client';

async function seed() {
    const api = new ApiClient();
    console.log('🌱 Starting Seed...');

    try {
        // 1. Create Admin
        console.log('Creating Admin...');
        try {
            await api.post('/auth/register', {
                email: 'admin@school.com',
                password: '123',
                name: 'Super Admin',
                role: 'ADMIN'
            });
        } catch (e: any) {
            console.log('Admin might already exist, trying login...');
        }

        const adminLogin = await api.post('/auth/login', { email: 'admin@school.com', password: '123' });
        const adminToken = adminLogin.token;
        api.setToken(adminToken);
        console.log('✅ Admin Logged In');

        // 2. Create Teacher
        console.log('Creating Teacher...');
        try {
            await api.post('/auth/register', {
                email: 'teacher1@school.com', // Username requested "teacher1", mapping to email for simplicity or username field if supported. Auth service uses email.
                password: '123',
                name: 'Teacher One',
                role: 'TEACHER'
            });
        } catch (e) { console.log('Teacher might already exist'); }
        console.log('✅ Teacher Created');

        // 3. Create Student
        console.log('Creating Student...');
        try {
            await api.post('/auth/register', {
                email: 'student1@school.com',
                password: '123',
                name: 'Student One',
                role: 'STUDENT'
            });
        } catch (e) { console.log('Student might already exist'); }
        console.log('✅ Student Created');

        // Reuse Admin Token for setting up Course Data
        api.setToken(adminToken);

        // 4. Create Semester
        console.log('Creating Semester...');
        let semester;
        try {
            semester = await api.post('/course/semesters', {
                name: 'Semester 1 2024',
                startDate: new Date().toISOString(),
                endDate: new Date(new Date().setMonth(new Date().getMonth() + 4)).toISOString()
            });
            console.log('✅ Semester Created');
        } catch (e) {
            console.log('Semester creation failed (likely exists). Fetching list...');
            const semesters = await api.get('/course/semesters');
            if (semesters.length > 0) {
                semester = semesters[0];
                console.log('Reusing existing semester:', semester.id);
            } else {
                throw new Error('Failed to create semester and none found.');
            }
        }

        // 5. Create Course
        console.log('Creating Course...');
        let course;
        try {
            course = await api.post('/course/courses', {
                code: 'CS101',
                name: 'Intro to Computer Science'
            });
            console.log('✅ Course Created:', course.code);
        } catch (e) {
            console.log('Course "CS101" creation failed:', e);
            console.log('Fetching existing courses...');
            const courses = await api.get('/course/courses');
            console.log('DEBUG: Full Courses List:', JSON.stringify(courses, null, 2));
            course = courses.find((c: any) => c.code === 'CS101');
            if (!course) throw new Error('Course CS101 creation failed and not found in list.');
            console.log('Reusing existing course:', course.code);
        }

        // 6. Get Teacher ID
        // We assume we can get it by login or list (if exists). Let's login as teacher to get ID.
        const teacherApi = new ApiClient();
        const teacherLogin = await teacherApi.post('/auth/login', { email: 'teacher1@school.com', password: '123' });
        const teacherId = teacherLogin.user.id;
        console.log('Got Teacher ID:', teacherId);

        // 7. Create Class
        console.log('Creating Class...');
        let classObj;
        try {
            classObj = await api.post('/course/classes', {
                code: 'CS101-A',
                courseId: course.id,
                semesterId: semester.id,
                teacherId: teacherId
            });
            console.log('✅ Class Created:', classObj.code);
        } catch (e) {
            console.log('Class "CS101-A" might already exist. Fetching teacher classes...');
            const classes = await api.get(`/course/classes/teacher/${teacherId}`);
            classObj = classes.find((c: any) => c.code === 'CS101-A');
            if (!classObj) throw new Error('Class CS101-A creation failed and not found.');
            console.log('Reusing existing class:', classObj.code);
        }

        // 8. Enroll Student
        const studentApi = new ApiClient();
        const studentLogin = await studentApi.post('/auth/login', { email: 'student1@school.com', password: '123' });
        const studentId = studentLogin.user.id;

        console.log('Enrolling Student...');
        try {
            await api.post('/course/enrollments', {
                studentId: studentId,
                classId: classObj.id
            });
            console.log('✅ Student Enrolled');
        } catch (e: any) {
            console.log('Student likely already enrolled (Unique Constraint). Skipping...');
        }

        console.log('\n🎉 Seeding Complete!');
        console.log('-----------------------------------');
        console.log('Admin: admin@school.com / 123');
        console.log('Teacher: teacher1@school.com / 123');
        console.log('Student: student1@school.com / 123');
        console.log('Class: CS101-A');
        console.log('-----------------------------------');

        return { classId: classObj.id };

    } catch (error) {
        console.error('❌ Seeding Failed:', error);
    }
}

// Make it runnable
if (require.main === module) {
    seed();
}

export { seed };
