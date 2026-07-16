# API Security Policy

## Authentication
- All requests require valid API key in `x-api-key` header
- JWT tokens supported via `Authorization: Bearer <token>` header

## Rate Limiting
- Default: 100 requests per 15 minutes
- Window configurable via `RATE_LIMIT_WINDOW_MS`
- Limit configurable via `RATE_LIMIT_MAX`

## Security Headers
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Strict-Transport-Security: max-age=31536000; includeSubDomains

## Protected Routes
- /api/v1 → Backend v1
- /api/v2 → Backend v2
- /admin → Admin backend

## Error Responses
- 401: Missing/invalid API key or token
- 429: Rate limit exceeded
- 500: Internal server error