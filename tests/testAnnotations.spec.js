import {test} from "@playwright/test"
test.describe("test1",async()=>{
   // await page.goto("https://google.com")
    await console.log("test1");

test.fail.only("test2",async({page})=>{
    await console.log("test2");
    test.setTimeout(5000)
    await page.goto("https://abcd.com")
})
})
test("test3",async({browser})=>{
    const context = await browser.newContext();
const page = await context.newPage();

     await page.goto("https://google.com")
         await console.log("test3");
})