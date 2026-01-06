import express from 'express';
import courseRouter from './course.controller';

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'UP', service: 'course-service' });
});

app.use('/', courseRouter);

app.listen(PORT, () => {
    console.log(`Course Service running on port ${PORT}`);
});
