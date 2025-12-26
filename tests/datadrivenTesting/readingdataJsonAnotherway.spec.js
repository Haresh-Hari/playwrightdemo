import {test,expect} from "@playwright/test"
import data from "../../testData/testArray.json"
test("json ",async ({page}) => {
   for(let key in data){
    for(let d of data[key]){
        await page.goto(d.url);
    await page.locator('#email').fill(d.un);
    await page.locator('#password').fill(d.pwd);
    await page.getByRole("button", { name: "Login" }).click();
    await page.pause()
    }
   }
})