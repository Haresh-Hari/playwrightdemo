import {test} from "@playwright/test"
test("dialog",async ({page}) => {
    await page.goto("https://demoqa.com/alerts");
    page.on("dialog",async (dialog) => {
        if(dialog.type()=='alert'){
            console.log(await dialog.message());
            await dialog.accept();
        }
        else if(dialog.type()=='confirm'){
            console.log(await dialog.message());
            await dialog.accept();
        }
        else if(dialog.type()=='prompt'){
            console.log(await dialog.message());
            await dialog.accept("tom");
        }  
    })
await page.locator('//button[@id="alertButton"]').click();
await page.locator("//button[@id='timerAlertButton']").click();
await page.locator("//button[@id='confirmButton']").click();
await page.locator("//button[@id='promtButton']").click();

})
test.only("dialog",async ({page}) => {
      await page.goto("https://demoqa.com/alerts");
      page.once("dialog",async (dialog) => {
        dialog.accept();
          await page.locator('//button[@id="alertButton"]').click();
      })
    

})