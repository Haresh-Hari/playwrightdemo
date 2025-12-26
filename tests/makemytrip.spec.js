import { test, expect } from "@playwright/test";

test("MakeMyTrip date selection", async ({ page }) => {

  await page.goto("https://www.makemytrip.com/");

  await page.waitForTimeout(3000);
  await page.mouse.click(10, 10); 
  await page.click("//label[@for='departure']");

  let targetMonth = "March 2026";
  let targetDay = "15";
  while (true) {
    const monthVisible = await page.locator(`//div[contains(@class,'DayPicker-Month')]//div[text()='${targetMonth}']`).isVisible();
    if (monthVisible) break;
    await page.click("//span[@aria-label='Next Month']"); 
  }
 await page.click(`//div[@class='DayPicker-Caption']//div[text()='${targetMonth}']/ancestor::div[contains(@class,'DayPicker-Month')]//p[text()='${targetDay}']`);

  await page.pause()
});
