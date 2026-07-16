import { strict as assert } from 'assert';
import request from 'supertest';
import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { rateLimitMiddleware } from '../middleware/rateLimit.js';
import { securityHeaders } from '../middleware/security.js';
import healthRouter from '../routes/health.js';

process.env.VALID_API_KEY = 'test-api-key';
process.env.JWT_SECRET = 'test-secret';

const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use(securityHeaders);
  app.use(rateLimitMiddleware);
  app.get('/health', healthRouter);
  app.get('/protected', authMiddleware, (req, res) => res.json({ success: true }));
  return app;
};

const runTests = async () => {
  let passed = 0;
  let failed = 0;

  console.log('\n=== Running Integration Tests ===\n');

  const app = createTestApp();

  const test = async (name, fn) => {
    try {
      await fn();
      console.log(`✓ ${name}`);
      passed++;
    } catch (err) {
      console.log(`✗ ${name}: ${err.message}`);
      failed++;
    }
  };

  await test('health endpoint returns status', async () => {
    const res = await request(app).get('/health');
    assert.strictEqual(res.status, 200, 'health should return 200');
    assert.ok(res.body.status, 'should have status');
  });

  await test('protected route rejects missing API key', async () => {
    const res = await request(app).get('/protected');
    assert.strictEqual(res.status, 401, 'should return 401');
  });

  await test('protected route rejects invalid API key', async () => {
    const res = await request(app).get('/protected').set('x-api-key', 'wrong-key');
    assert.strictEqual(res.status, 403, 'should return 403');
  });

  await test('protected route accepts valid API key', async () => {
    const res = await request(app).get('/protected').set('x-api-key', 'test-api-key');
    assert.strictEqual(res.status, 200, 'should return 200');
  });

  await test('security headers are set', async () => {
    const res = await request(app).get('/health');
    assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
    assert.strictEqual(res.headers['x-frame-options'], 'DENY');
  });

  await test('404 for unknown routes', async () => {
    const res = await request(app).get('/unknown').set('x-api-key', 'test-api-key');
    assert.strictEqual(res.status, 404, 'should return 404');
  });

  console.log(`\nResults: ${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
};

runTests();