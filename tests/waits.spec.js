import {test,expect} from "@playwright/test"
test("autowait",async ({page}) => {
    await page.goto("https://www.flipkart.com/");
   await page.locator('//input[@name="q"]').fill("shoes for men");
   await page.locator("//li[@class='_3D0G9a']").first().waitFor(); 
   let sug=await page.locator("//li[@class='_3D0G9a']").allTextContents();
   console.log(sug); 
})