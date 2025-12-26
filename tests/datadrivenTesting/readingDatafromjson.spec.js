import {test,expect} from "@playwright/test"
import fs from "fs"
import path from "path"
let datafile =fs.readFileSync(path.join(__dirname,"../../testData/test.json"))
let data=JSON.parse(datafile)
test("json",async ({page}) => {
    await page.goto(data.url);
    await page.locator('#email').fill(data.un);
    await page.locator('#password').fill(data.pwd);
    await page.getByRole("button", { name: "Login" }).click();
    await page.pause()
})