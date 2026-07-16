import axios from 'axios';

const API_URL = process.env.API_URL || 'http://localhost:3000';
const API_KEY = process.env.VALID_API_KEY || 'dev-api-key-12345';

async function testRateLimit() {
  console.log('Testing rate limiting...\n');
  
  const results = { success: 0, rateLimited: 0, authFailed: 0 };
  
  for (let i = 1; i <= 120; i++) {
    try {
      const res = await axios.get(`${API_URL}/api/v1/test`, {
        headers: { 'x-api-key': API_KEY }
      });
      results.success++;
      console.log(`[${i}] Success: ${res.status}`);
    } catch (err) {
      if (err.response?.status === 429) {
        results.rateLimited++;
        console.log(`[${i}] Rate limited!`);
      } else if (err.response?.status === 401 || err.response?.status === 403) {
        results.authFailed++;
        console.log(`[${i}] Auth failed`);
      }
    }
  }
  
  console.log('\nResults:', results);
}

async function testAuth() {
  console.log('\nTesting authentication...\n');
  
  try {
    await axios.get(`${API_URL}/api/v1/test`);
    console.log('No API key - should fail: UNEXPECTED');
  } catch (err) {
    if (err.response?.status === 401) {
      console.log('Missing API key - correctly rejected 401');
    }
  }
  
  try {
    await axios.get(`${API_URL}/api/v1/test`, {
      headers: { 'x-api-key': 'invalid-key' }
    });
    console.log('Invalid API key - should fail: UNEXPECTED');
  } catch (err) {
    if (err.response?.status === 403) {
      console.log('Invalid API key - correctly rejected 403');
    }
  }
}

async function main() {
  console.log('=== API Gateway Security Tests ===\n');
  await testAuth();
  await testRateLimit();
}

main().catch(console.error);