import {test} from "@playwright/test"
test("fixtures",async({browser})=>{
   // await page.goto("https://www.w3schools.com/js/js_sets.asp");
  let context= await browser.newContext();
  let page =await browser.newPage();
  await page.goto("https://www.w3schools.com/js/js_sets.asp")
})