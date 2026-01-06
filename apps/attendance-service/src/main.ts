import express from 'express';
import attendanceRouter from './attendance.controller';

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'UP', service: 'attendance-service' });
});

app.use('/', attendanceRouter);

app.listen(PORT, () => {
    console.log(`Attendance Service running on port ${PORT}`);
});
