import {test} from "@playwright/test"
test("drag and drop",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("//section[.='Mouse Actions']").click();
    await page.locator("//section[.='Drag & Drop']").click();
    await page.locator("//div[text()='Drag Me']").hover()
    await page.mouse.down()
    await page.mouse.move(2000,3000)
    await page.mouse.up();
//     //darg and drop to position
//     await page.locator("//a[.='Drag Position']").click();
//     await page.locator("//div[text()='Mobile Charger']").hover()
//     await page.mouse.down();
//     await page.locator('//div[contains(@class,"drop-column  min-h")]').hover();
//     await page.mouse.up()
//     //drag and drop using boundingBox()
//     await page.locator("//div[text()='Mobile Charger']").hover()
//     await page.mouse.down()
//     let box =await page.locator('//div[contains(@class,"drop-column  min-h")]').boundingBox()
//     await page.mouse.move(box.x,box.y);
//     await page.mouse.up();
//     //drag and drop using dragTO()
//    let target= await page.locator('//div[contains(@class,"drop-column  min-h")]')
//    let source= await page.locator("//div[text()='Mobile Charger']")
//    await source.dragTo(target);
//     //await page.locator("//section[text()='Mouse Hover']").click();

})