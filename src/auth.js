import jwt from 'jsonwebtoken';
import 'dotenv/config';

/**
 * Authenticates with Salesforce using OAuth 2.0 JWT Bearer flow
 * @returns {Promise<{accessToken: string, instanceUrl: string}>}
 */
export async function authenticate() {
  const consumerKey = process.env.SF_CONSUMER_KEY;
  const username = process.env.SF_USERNAME;
  const loginUrl = process.env.SF_LOGIN_URL;
  const privateKey = process.env.SF_PRIVATE_KEY;

  if (!consumerKey || !username || !loginUrl || !privateKey) {
    throw new Error('Missing required environment variables. Check SF_CONSUMER_KEY, SF_USERNAME, SF_LOGIN_URL, SF_PRIVATE_KEY');
  }

  // Create JWT claims
  const claims = {
    iss: consumerKey,           // Consumer Key (client_id)
    sub: username,              // Salesforce username
    aud: loginUrl,              // Salesforce login URL (audience)
    exp: Math.floor(Date.now() / 1000) + 300, // Expires in 5 minutes
  };

  // Sign the JWT with the private key
  const token = jwt.sign(claims, privateKey, { algorithm: 'RS256' });

  // Exchange JWT for access token
  const tokenUrl = `${loginUrl}/services/oauth2/token`;

  const params = new URLSearchParams();
  params.append('grant_type', 'urn:ietf:params:oauth:grant-type:jwt-bearer');
  params.append('assertion', token);

  const response = await fetch(tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Authentication failed: ${data.error} - ${data.error_description}`);
  }

  return {
    accessToken: data.access_token,
    instanceUrl: data.instance_url,
    tokenType: data.token_type,
  };
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('Authenticating with Salesforce using JWT Bearer flow...\n');

  try {
    const result = await authenticate();
    console.log('Authentication successful!\n');
    console.log('Instance URL:', result.instanceUrl);
    console.log('Token Type:', result.tokenType);
    console.log('Access Token:', result.accessToken.substring(0, 50) + '...');
  } catch (error) {
    console.error('Authentication failed:', error.message);
    process.exit(1);
  }
}
