import { test, expect } from '@playwright/test';

//Here is the script
test('login page again', async ({ page, request }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator(`internal:role=textbox[name="Email"i]`).click();
  await page.locator(`internal:role=textbox[name="Email"i]`).fill('babar.a@genisys-group.com');
  await page.locator(`internal:role=textbox[name="Password"i]`).click();
  await page.locator(`internal:role=textbox[name="Password"i]`).fill('W31come@127377');
  await page.locator(`internal:role=button[name="Sign In"i]`).click();
  await page.locator(`internal:role=button[name="New Project"i]`).click();
  await page.locator(`div >> internal:has-text=/^Create a new application from scratch$/ >> nth=1`).click();
  await page.locator(`internal:role=textbox[name="* Project Name :"i]`).click();
  await page.locator(`internal:role=textbox[name="* Project Name :"i]`).fill('Quality 2');
  await page.locator(`internal:role=button[name="Create Project"i]`).click();
});

