import express from 'express';
import authRouter from './auth.controller';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'UP', service: 'auth-service' });
});

app.use('/', authRouter);

app.listen(PORT, () => {
    console.log(`Auth Service running on port ${PORT}`);
});
