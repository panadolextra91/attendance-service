import { Router, Request, Response } from 'express';
import { ReportingService } from './reporting.service';

const router = Router();
const service = new ReportingService();

router.post('/reports', async (req: Request, res: Response) => {
    try {
        const result = await service.createReport(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/reports', async (req: Request, res: Response) => {
    const result = await service.getReports();
    res.json(result);
});

router.get('/reports/:id', async (req: Request, res: Response) => {
    const result = await service.getReport(req.params.id);
    if (!result) return res.status(404).json({ error: 'Not found' });
    res.json(result);
});

export default router;
