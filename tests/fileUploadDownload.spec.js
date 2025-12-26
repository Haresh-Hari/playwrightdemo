import {test,expect} from "@playwright/test"
import path from "path"
import fs from 'fs'
test("upload",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/fileUpload?sublist=0")
    await page.locator('//input[@id="resume"]').setInputFiles(path.join(__dirname,"uploadfiles/hello.txt"))
   
    
})
test("dowload",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator('//textarea[@id="writeArea"]').fill("test.pdf")
    await page.getByRole("button",{name:'Download'}).click();
    const [dowload]=await Promise.all([page.waitForEvent('dowload')])
    // setInputFiles(path.join(__dirname,"uploadfiles/hello.txt"))
       
})
