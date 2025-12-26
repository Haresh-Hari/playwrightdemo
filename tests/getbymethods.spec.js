import {test} from "@playwright/test"
test("getby",async({page})=>{
    await page.goto ("https://www.saucedemo.com/")
    await page.getByTestId("password").fill("abc");
  //  await page.getByRole("text",{id:"user-name"}).fill("Hari")
    await page.getByRole("textbox", { name: "Username" }).fill("Hari");

}) 
test.only("get",async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    await page.getByAltText("searchIcon").click();
    await page.getByText("With placeholder").click();
 await page.getByPlaceholder("Enter your name").fill("akjadjkabd")
 await page.getByLabel("name").fill("hahhahah");
})