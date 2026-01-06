import { Router, Request, Response } from 'express';
import { AttendanceService } from './attendance.service';

const router = Router();
const service = new AttendanceService();

router.post('/sessions', async (req: Request, res: Response) => {
    try {
        const result = await service.createSession(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

router.post('/checkin', async (req: Request, res: Response) => {
    try {
        const result = await service.checkIn(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/sessions/:sessionId/records', async (req: Request, res: Response) => {
    try {
        const result = await service.getSessionRecords(req.params.sessionId);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

export default router;
