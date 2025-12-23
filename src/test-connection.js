import { authenticate } from './auth.js';

/**
 * Tests the Salesforce connection by fetching organization info
 */
async function testConnection() {
  console.log('Testing Salesforce connection...\n');

  // Authenticate
  const auth = await authenticate();
  console.log('Authentication successful!');
  console.log('Instance URL:', auth.instanceUrl, '\n');

  // Fetch organization info using REST API
  const orgInfoUrl = `${auth.instanceUrl}/services/data/v59.0/sobjects/`;

  const response = await fetch(orgInfoUrl, {
    method: 'GET',
    headers: {
      'Authorization': `${auth.tokenType} ${auth.accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`API call failed: ${response.status} - ${errorData}`);
  }

  const data = await response.json();

  console.log('Connection test successful!');
  console.log(`Found ${data.sobjects.length} Salesforce objects\n`);

  // Show first few objects
  console.log('Sample objects:');
  data.sobjects.slice(0, 10).forEach(obj => {
    console.log(`  - ${obj.name} (${obj.label})`);
  });
  console.log('  ...');
}

testConnection().catch(error => {
  console.error('Error:', error.message);
  process.exit(1);
});
