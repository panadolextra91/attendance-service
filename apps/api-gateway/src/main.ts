import express from 'express';
import cors from 'cors';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
app.use(cors()); // Enable CORS for all origins (simpler for development)
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
    res.json({ status: 'UP', service: 'api-gateway' });
});

// Proxy routes
app.use('/auth', createProxyMiddleware({
    target: 'http://auth-service:3001',
    changeOrigin: true,
    pathRewrite: { '^/auth': '' }
}));
app.use('/course', createProxyMiddleware({
    target: 'http://course-service:3002',
    changeOrigin: true,
    pathRewrite: { '^/course': '' }
}));
app.use('/attendance', createProxyMiddleware({
    target: 'http://attendance-service:3003',
    changeOrigin: true,
    pathRewrite: { '^/attendance': '' }
}));
app.use('/report', createProxyMiddleware({
    target: 'http://reporting-service:3004',
    changeOrigin: true,
    pathRewrite: { '^/report': '' }
}));

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
