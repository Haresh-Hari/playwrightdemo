import { test } from '@playwright/test';

test('borken links', async ({ page }) => {
  await page.goto("https://www.flipkart.com/")
const links = await page.locator('//a').evaluateAll(elements => 
    elements.map(el => el.getAttribute('href'))
  );
for (let link of links) {
  if (!link || link.startsWith('#') || link.startsWith('javascript')) 
      continue;
  const targetURL = new URL(link, page.url()).href;
  const response = await page.request.get(targetURL);
  if (response.status() >= 400) {
    console.log('Broken link:',targetURL);
  }
}
});
