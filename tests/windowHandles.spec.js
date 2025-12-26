import {test} from "@playwright/test";
test("Multiple window handling", async ({ page, context }) => {
  await page.goto("https://demoqa.com/browser-windows");

  // Capture popup
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    page.click("#windowButton")
  ]);

  console.log("Popup Title:", await popup.title());

  // Capture new tab
  const [newTab] = await Promise.all([
    context.waitForEvent("page"),
    page.click("#tabButton"),
      page.pause()
  ]);

  console.log("New Tab URL:", newTab.url());

});