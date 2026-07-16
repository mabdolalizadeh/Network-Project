# Secure API Gateway

A Node.js API Gateway with rate limiting, authentication, and security headers.

## Features
- Reverse proxying to backend services
- API key authentication
- JWT token support
- Rate limiting with configurable limits
- Security headers (Helmet)
- CORS support

## Setup
```bash
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

## Testing Attack Protection
```bash
# Rate limiting test (will be blocked after limit)
for i in {1..150}; do curl http://localhost:3000/api/v1/; done
```