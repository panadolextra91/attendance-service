import { Router, Request, Response } from 'express';
import { AuthService } from './auth.service';

const router = Router();
const authService = new AuthService();

router.post('/register', async (req: Request, res: Response) => {
    try {
        const user = await authService.register(req.body);
        res.status(201).json(user);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

router.post('/login', async (req: Request, res: Response) => {
    try {
        const result = await authService.login(req.body);
        res.json(result);
    } catch (error: any) {
        res.status(401).json({ error: error.message });
    }
});

router.post('/verify', async (req: Request, res: Response) => {
    try {
        const { token } = req.body;
        const decoded = await authService.validateToken(token);
        res.json({ valid: true, decoded });
    } catch (error: any) {
        res.status(401).json({ valid: false, error: error.message });
    }
});

router.get('/profile', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) throw new Error('No token provided');

        const token = authHeader.split(' ')[1];
        const decoded: any = await authService.validateToken(token);

        const user = await authService.getProfile(decoded.userId);
        res.json(user);
    } catch (error: any) {
        res.status(401).json({ error: error.message });
    }
});

export default router;
