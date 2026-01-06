import express from 'express';
import reportingRouter from './reporting.controller';

const app = express();
const PORT = process.env.PORT || 3004;

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'UP', service: 'reporting-service' });
});

app.use('/', reportingRouter);

app.listen(PORT, () => {
    console.log(`Reporting Service running on port ${PORT}`);
});
