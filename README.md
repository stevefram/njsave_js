# NJSave Salesforce Integration

Connects to Salesforce using OAuth 2.0 JWT Bearer token authentication.

## Setup

1. Copy `.env.example` to `.env` and fill in your credentials
2. Install dependencies:
   ```bash
   npm install
   ```

## Commands

```bash
# Test authentication
npm run auth

# Test connection and list Salesforce objects
npm run test-connection
```

## Configuration

Required environment variables in `.env`:
- `SF_CONSUMER_KEY` - Connected App consumer key
- `SF_USERNAME` - Salesforce username
- `SF_LOGIN_URL` - Login URL (e.g., https://test.salesforce.com)
- `SF_PRIVATE_KEY` - Private key for JWT signing

## Known Issues

**23-Dec-2025**: Authentication fails with `invalid_grant - user hasn't approved this consumer`.
