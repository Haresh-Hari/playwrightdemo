import { test, expect } from "@playwright/test";

test("kabadi", async ({page}) => {
  await page.goto("https://www.prokabaddi.com/");

  let data = await page
.locator('//div[@class="table-body"]//div[@class="team-name"] | //div[@class="table-body"]//div[@class="table-data points"]')
    .allTextContents();
console.log(data);

  await page.locator("//span[.='Teams']").click();
  await page.locator("//p[.='Bengaluru']").click();
  let details =await page.locator('//div[@class="stats-listing"]/descendant::p').allTextContents()
  console.log(details);
});
