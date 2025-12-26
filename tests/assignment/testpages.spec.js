import {test,expect} from "@playwright/test"
test("dialog",async ({page}) => {
    await page.goto("https://testpages.eviltester.com/pages/basics/alerts-javascript/")
    await Promise.all([ page.once("dialog",async (dialog) => {
    dialog.accept(); }),page.getByRole("button",{name:"Show alert box"}).click()])
    await expect(page.locator("//p[@id='alertexplanation']")).toHaveText("You triggered and handled the alert dialog")
   await Promise.all([page.once("dialog",async (dia) => {
  dia.accept();  }),page.getByRole("button",{name:"Show confirm box"}).click()])
  await expect(page.locator("//p[@id='confirmexplanation']")).toContainText("You clicked") 
  await Promise.all([page.once("dialog",async (dia) => {
  dia.accept("hello");  }),page.getByRole("button",{name:"Show prompt box"}).click()])
  await expect(page.locator("//p[@id='promptexplanation']")).toContainText("You clicked") 

})