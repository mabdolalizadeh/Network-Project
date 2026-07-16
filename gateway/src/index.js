import express from 'express';
import http from 'http';
import { createProxyMiddleware } from 'http-proxy-middleware';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import { config } from './config/config.js';
import { authMiddleware } from './middleware/auth.js';
import { rateLimitMiddleware } from './middleware/rateLimit.js';
import { securityHeaders } from './middleware/security.js';
import healthRouter from './routes/health.js';

const app = express();
const server = http.createServer(app);

app.use(helmet());
app.use(cors(config.cors));
app.use(express.json());

app.use(securityHeaders);
app.use(rateLimitMiddleware);

app.get('/health', healthRouter);

app.use(config.apiKeyHeader, authMiddleware);

Object.entries(config.backends).forEach(([path, target]) => {
  app.use(path, createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: { [`^${path}`]: '' },
    onProxyReq: (proxyReq, req) => {
      proxyReq.setHeader('X-Forwarded-For', req.ip);
      proxyReq.setHeader('X-Gateway-Auth', req.headers[config.apiKeyHeader]);
    }
  }));
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

server.listen(config.port, () => {
  console.log(`API Gateway running on port ${config.port}`);
});