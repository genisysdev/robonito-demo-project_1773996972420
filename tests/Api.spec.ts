import { test, expect } from '@playwright/test';

//Here is the script
test('Api', async ({ page, request }) => {

  const startTime1 = Date.now();
  const response1 = await request.get(' http://localhost:5173/src/api/api.ts', {
  });
  const responseTime1 = Date.now() - startTime1;
  const responseBody1 = await response1.text();
  const responseSize1 = Buffer.byteLength(responseBody1, 'utf8');
  let data1;
  try {
    data1 = JSON.parse(responseBody1);
  } catch (e) {
    data1 = null;
  }

  expect(response1.ok()).toBeTruthy();
});

