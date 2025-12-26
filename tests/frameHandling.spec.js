
import { test, expect } from "@playwright/test";

test("Handle nested frames at QSpiders", async ({ page }) => {

  await page.goto("https://demoapps.qspiders.com/ui/frames/nestedWithMultiple?sublist=3");
  const outer = page.frameLocator("//iframe[@class='w-full h-96']")
  const inner = outer.frameLocator("//iframe");
  const un = inner.frameLocator("//iframe").nth(0)
  console.log(un);
  await un.locator('//input[@name="email"]').fill("Admin@gmail.com");
  const pwd = inner.frameLocator("//iframe").nth(1)
  await pwd.locator('//input[@id="password"]').fill("Admin@1234");
  const conpwd = inner.frameLocator("//iframe").nth(2);
  await pwd.locator('//input[@id="confirm"]').fill("Admin@1234");
  const btn = inner.frameLocator("//iframe").nth(3);
  await inner.getByRole("button", { name: "Submit" }).click();

});
