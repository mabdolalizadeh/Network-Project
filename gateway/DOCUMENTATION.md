# Secure API Gateway - Documentation

## Project Overview

A Node.js API Gateway with rate limiting, authentication, and security features to protect backend services.

## Features Implemented

### 1. Reverse Proxying
- Forwards requests to configured backend services
- Routes: `/api/v1`, `/api/v2`, `/admin`
- Adds forwarding headers: `X-Forwarded-For`, `X-Gateway-Auth`

### 2. Rate Limiting
- Configurable window (default: 15 minutes)
- Configurable max requests (default: 100)
- Returns HTTP 429 when limit exceeded

### 3. Authentication
- API Key validation via `x-api-key` header
- JWT Bearer token support via `Authorization` header
- Unauthorized requests rejected with HTTP 401/403

### 4. Security Headers
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Strict-Transport-Security

## Project Structure

```
gateway/
├── package.json           # Dependencies and scripts
├── src/
│   ├── index.js          # Main entry point
│   ├── config/
│   │   └── config.js     # Configuration management
│   ├── middleware/
│   │   ├── auth.js       # Authentication middleware
│   │   ├── rateLimit.js  # Rate limiting middleware
│   │   └── security.js   # Security headers middleware
│   ├── routes/
│   │   └── health.js     # Health check endpoint
│   └── test/
│       ├── test.js               # Unit tests
│       └── integration.test.js   # Integration tests
├── scripts/
│   └── attack-test.js    # Security testing script
├── .env                  # Environment configuration
├── .env.example          # Example env file
├── .gitignore            # Git ignore rules
├── README.md             # Quick start guide
├── DOCUMENTATION.md      # This file
└── API_SECURITY_POLICY.md # Security policy document
```

## Installation

```bash
npm install
```

## Usage

```bash
# Start gateway
npm start

# Run security tests
npm run test:attack
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GATEWAY_PORT` | Gateway server port | 3000 |
| `API_KEY_HEADER` | Header for API key | x-api-key |
| `VALID_API_KEY` | Valid API key for authentication | - |
| `JWT_SECRET` | Secret for JWT verification | - |
| `CORS_ORIGIN` | CORS origin policy | * |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in ms | 900000 |
| `RATE_LIMIT_MAX` | Max requests per window | 100 |

## Testing Security

The `scripts/attack-test.js` tests:
1. Missing API key (expects 401)
2. Invalid API key (expects 403)
3. Rate limiting (expects 429 after limit)

## Test Cases

### Unit Tests (`src/test/test.js`)
- config exports valid object
- auth middleware is function
- rateLimit middleware exists
- security middleware is function
- health route exists
- config has default backends
- rateLimit has default values

### Integration Tests (`src/test/integration.test.js`)
- health endpoint returns status
- protected route rejects missing API key (401)
- protected route rejects invalid API key (403)
- protected route accepts valid API key (200)
- security headers are set (X-Content-Type-Options, X-Frame-Options)
- 404 for unknown routes

Run tests: `npm test`