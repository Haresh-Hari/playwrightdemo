const { test } = require('@playwright/test');
const fs = require('fs');

test('write JSON file', async ({ page }) => {
  await page.goto('https://example.com');

  // Example: extracting some data from page
  const title = await page.title();
  const url = page.url();

  // Data to save
  const data = {
    pageTitle: title,
    pageURL: url
  };

  // Convert JS object to JSON string
  const jsonData = JSON.stringify(data, null, 2);

  // Write JSON to file
  fs.writeFileSync('pageData.json', jsonData);

  console.log('Data saved to pageData.json');
});
