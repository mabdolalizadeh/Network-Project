import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.GATEWAY_PORT || '3000'),
  apiKeyHeader: process.env.API_KEY_HEADER || 'x-api-key',
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
  },
  backends: {
    '/api/v1': process.env.BACKEND_V1 || 'http://localhost:4001',
    '/api/v2': process.env.BACKEND_V2 || 'http://localhost:4002',
    '/admin': process.env.BACKEND_ADMIN || 'http://localhost:4003'
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
    max: parseInt(process.env.RATE_LIMIT_MAX || '100')
  },
  jwtSecret: process.env.JWT_SECRET || 'default-secret-change-me'
};