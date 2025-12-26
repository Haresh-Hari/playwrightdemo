import {test,expect} from "@playwright/test"
// test("test",async ({page}) => {
//     await page.goto("https://www.naukri.com/registration/createAccount")
//     await page.locator('//a[@id="login_Layer"]').click();
//     await page.getByLabel("Email ID / Username").fill("haresh.msk97@gmail.com");
//     await page.locator('//input[@id="passwordField"]').fill("haresh123")
//     await page.locator('button[type="submit"]').first().click();
// })

// test("Naukri login test", async ({ page }) => {
//   await page.goto("https://www.naukri.com/registration/createAccount");

//  await page.getByRole('link',{name:'Login'}).click();
//   await page.getByRole('textBox',{name:"Username"}).fill("haresh.msk65@gmail.com");
//   await page.getByRole('textBox',{name:"Enter Password"}).fill("Hari#1997PAR");
//    await page.locator("//button[.='Login']").first().click();
//    await page.locator('//div[@class="nI-gNb-sb__main"]').click();
//    await page.locator("//input[contains(@placeholder,'Enter keyword')]").fill("selenium");
//    await page.locator('//input[@placeholder="Enter location"]').fill("bengaluru");
//    await page.locator("//span[.='Search']").click();
//    await page.locator('//div[@class="styles_jlc__main__VdwtF"]/descendant::a[@class="title "]').first().waitFor();

//    let jobs=await page.locator('//div[@class="styles_jlc__main__VdwtF"]/descendant::a[@class="title "]').all();
// for(let job of jobs){
//   await  console.log(job);
// }
//    await page.pause();
// });


test("Naukri Auto Apply", async ({ page, context }) => {
await page.goto("https://www.naukri.com/registration/createAccount");
await page.getByRole('link',{name:'Login'}).click();
  await page.getByRole('textBox',{name:"Username"}).fill("haresh.msk65@gmail.com");
  await page.getByRole('textBox',{name:"Enter Password"}).fill("Hari#1997PAR");
   await page.locator("//button[.='Login']").first().click();
   await page.locator('//div[@class="nI-gNb-sb__main"]').click();
   await page.locator("//input[contains(@placeholder,'Enter keyword')]").fill("selenium");
   await page.locator('//input[@placeholder="Enter location"]').fill("bengaluru");
   await page.locator("//span[.='Search']").click();
   await page.locator('//div[@class="styles_jlc__main__VdwtF"]/descendant::a[@class="title "]').first().waitFor();

   
  const jobs = await page.locator('//div[@class="styles_jlc__main__VdwtF"]/descendant::a[@class="title "]');

  const count = await jobs.count();
  console.log("Total Jobs Found: " + count);

  for (let i = 0; i < count; i++) {
    const job = jobs.nth(i);

    const [newTab] = await Promise.all([
      context.waitForEvent("page"),
      job.click()
    ]);

    await newTab.waitForLoadState("domcontentloaded");

    const applyBtn = newTab.locator("//button[contains(.,'Apply') or contains(., 'apply')]");
    
    if (await applyBtn.isVisible()) {
      console.log(`Applying job ${i+1}`);
      await applyBtn.click();
      await newTab.waitForTimeout(3000); 
    } else {
      console.log(`No Apply button for job ${i+1}`);
    }

    await newTab.close();
  }

  console.log("All job applications attempted!");
  await page.pause();
});
