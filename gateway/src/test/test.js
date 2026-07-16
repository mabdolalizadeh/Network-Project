import { strict as assert } from 'assert';
import { config } from '../config/config.js';
import { authMiddleware } from '../middleware/auth.js';
import { rateLimitMiddleware } from '../middleware/rateLimit.js';
import { securityHeaders } from '../middleware/security.js';
import healthRouter from '../routes/health.js';

const tests = {
  passed: 0,
  failed: 0,
  run: (name, fn) => {
    try {
      fn();
      console.log(`✓ ${name}`);
      tests.passed++;
    } catch (err) {
      console.log(`✗ ${name}: ${err.message}`);
      tests.failed++;
    }
  }
};

console.log('\n=== Running Unit Tests ===\n');

tests.run('config exports valid object', () => {
  assert.ok(config, 'config should exist');
  assert.ok(typeof config.port === 'number', 'port should be number');
  assert.ok(typeof config.apiKeyHeader === 'string', 'apiKeyHeader should be string');
  assert.ok(config.backends, 'backends should exist');
});

tests.run('auth middleware is function', () => {
  assert.ok(typeof authMiddleware === 'function', 'authMiddleware should be function');
});

tests.run('rateLimit middleware exists', () => {
  assert.ok(rateLimitMiddleware, 'rateLimitMiddleware should exist');
});

tests.run('security middleware is function', () => {
  assert.ok(typeof securityHeaders === 'function', 'securityHeaders should be function');
});

tests.run('health route exists', () => {
  assert.ok(healthRouter, 'healthRouter should exist');
  assert.ok(typeof healthRouter === 'function', 'healthRouter should be function');
});

tests.run('config has default backends', () => {
  assert.ok(config.backends['/api/v1'], '/api/v1 backend should exist');
  assert.ok(config.backends['/api/v2'], '/api/v2 backend should exist');
  assert.ok(config.backends['/admin'], '/admin backend should exist');
});

tests.run('rateLimit has default values', () => {
  assert.ok(config.rateLimit.windowMs > 0, 'windowMs should be positive');
  assert.ok(config.rateLimit.max > 0, 'max should be positive');
});

console.log(`\nResults: ${tests.passed} passed, ${tests.failed} failed`);
process.exit(tests.failed > 0 ? 1 : 0);