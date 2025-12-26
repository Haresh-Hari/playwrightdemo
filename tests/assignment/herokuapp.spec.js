import {test,expect} from "@playwright/test"
import path from "path";
test("frames",async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/nested_frames");
    let frametop=await page.frameLocator('//frame[@name="frame-top"]')
   let frameleft =await frametop.frameLocator('//frame[@name="frame-left"]')
   console.log( await frameleft.locator("//body").textContent())
})

test.only("File Upload", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/upload");
await page.waitForLoadState("load")
  const filePath = path.join(__dirname, "../uploadfiles/hello.txt");
  await page.setInputFiles("#file-upload", filePath);
  await page.click("#file-submit");
  await expect(page.locator("#uploaded-files")).toHaveText("hello.txt");
});  