import{test,expect} from "@playwright/test"
test("test",async ({page}) => {
   await page.goto("https://www.flipkart.com/")
    await page.locator('//input[@name="q"]').fill("shoes for men");
    await page.keyboard.press("Enter");
    let sort=await page.locator("//div[.='Price -- High to Low']") 
    await sort.waitFor();
  await sort.click();
    await page.waitForLoadState("networkidle");
    let products=await page.locator('//a[@class="CIaYa1"]').all();

    for (const product of products) {
    const text = await product.innerText();

    if (text.includes("REEBOK")) {
      console.log("Found product:", text);
      await product.click();
      break;
    }
  }
    await page.pause()
})