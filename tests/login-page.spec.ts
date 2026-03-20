import { test, expect } from '@playwright/test';

//Here is the script
test('login page', async ({ page, request }) => {
  await page.goto('http://localhost:5173/login');
  await page.locator(`internal:role=textbox[name="Email"i]`).click();
  await page.locator(`<input placeholder="you@example.com" class="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-[#181811] focus:outline-0 focus:ring-2 focus:ring-[#4f46e5] focus:border-[#4f46e5] border border-[#e6e6db] bg-white h-12 placeholder:text-[#8c8b5f] px-5 text-base font-normal leading-normal transition-all" type="text" value="babar.a@genisys-group.com" name="email">`).fill('babar.a@genisys-group.com');
  await page.locator(`internal:role=textbox[name="Password"i]`).click();
  await page.locator(`internal:role=textbox[name="Password"i]`).fill('W31come@127377');
  await page.locator(`internal:role=button[name="Sign In"i]`).click();
  await page.locator(`internal:role=button[name="New Project"i]`).click();
  await page.locator(`div >> internal:has-text=/^Create a new application from scratch$/ >> nth=0`).click();
  await page.locator(`div >> internal:has-text=/^Create a new application from scratch$/ >> nth=0`).click();
  await page.locator(`internal:role=textbox[name="* Project Name :"i]`).click();
  await page.locator(`internal:role=textbox[name="* Project Name :"i]`).fill('testing 1new');
  await page.locator(`internal:role=button[name="Create Project"i]`).click();
});

