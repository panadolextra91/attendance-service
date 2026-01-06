import { Router, Request, Response } from 'express';
import { CourseService } from './course.service';

const router = Router();
const courseService = new CourseService();

router.post('/semesters', async (req: Request, res: Response) => {
    try {
        const result = await courseService.createSemester(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/semesters', async (req: Request, res: Response) => {
    const result = await courseService.getSemesters();
    res.json(result);
});

router.post('/courses', async (req: Request, res: Response) => {
    try {
        const result = await courseService.createCourse(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/courses', async (req: Request, res: Response) => {
    const result = await courseService.getCourses();
    res.json(result);
});

router.post('/classes', async (req: Request, res: Response) => {
    try {
        const result = await courseService.createClass(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/classes/teacher/:teacherId', async (req: Request, res: Response) => {
    const result = await courseService.getClassesByTeacher(req.params.teacherId);
    res.json(result);
});

router.get('/classes/student/:studentId', async (req: Request, res: Response) => {
    const result = await courseService.getClassesByStudent(req.params.studentId);
    res.json(result);
});

router.post('/enrollments', async (req: Request, res: Response) => {
    try {
        const result = await courseService.enrollStudent(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

export default router;
