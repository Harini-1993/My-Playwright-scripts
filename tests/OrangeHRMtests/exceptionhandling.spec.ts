import { test, expect } from '@playwright/test';

test('Promise.all parallel API calls', async ({ request }) => {
  const [r1, r2] = await Promise.all([
    request.get('https://jsonplaceholder.typicode.com/users/1'),
    request.get('https://jsonplaceholder.typicode.com/users/2'),
  ]);
  expect(r1.status()).toBe(200);
  expect(r2.status()).toBe(200);
});

test('try/catch - genuine network failure', async ({ request }) => {
  let didFail = false;

  try {
    await request.get('https://this-domain-does-not-exist-asdf123.com');
  } catch (error) {
    didFail = true;
    console.log('Request genuinely failed as expected:', error);
  }

  // without this, the test would "pass" even if the catch block never ran at all
  expect(didFail).toBe(true);
});

test('404 is a normal fulfilled response, not a rejection', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/nonexistent-endpoint');
  expect(response.status()).toBe(404); // resolves fine, no throw involved
});