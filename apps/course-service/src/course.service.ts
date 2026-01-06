import prisma from './prisma';

export class CourseService {
    // Course Management
    async createSemester(data: any) {
        return prisma.semester.create({ data });
    }

    async getSemesters() {
        return prisma.semester.findMany();
    }

    async createCourse(data: any) {
        return prisma.course.create({ data });
    }

    async getCourses() {
        return prisma.course.findMany();
    }

    // Class Management
    async createClass(data: any) {
        return prisma.class.create({ data });
    }

    async getClassesByTeacher(teacherId: string) {
        return prisma.class.findMany({
            where: { teacherId },
            include: { course: true, semester: true }
        });
    }

    async getClassesByStudent(studentId: string) {
        return prisma.enrollment.findMany({
            where: { studentId },
            include: {
                class: {
                    include: { course: true, semester: true }
                }
            }
        });
    }

    // Enrollment
    async enrollStudent(data: { studentId: string, classId: string }) {
        // Check if class exists
        const classExists = await prisma.class.findUnique({ where: { id: data.classId } });
        if (!classExists) throw new Error('Class not found');

        return prisma.enrollment.create({
            data: {
                studentId: data.studentId,
                classId: data.classId
            }
        });
    }
}
