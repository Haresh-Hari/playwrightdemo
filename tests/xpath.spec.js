import {test} from "@playwright/test"
test("amazon",async ({page}) => {
    await page.goto ("https://www.amazon.in/")
    await page.locator('//input[@id="twotabsearchtextbox"]').fill("samsung phones")
    await page.locator('//input[@id="nav-search-submit-button"]').click();
    await page.locator('(//div[@role="listitem"])[1]')
    await page.locator("//span[.='Android 13.0']/preceding-sibling::div/descendant::input").click()

})
test("https://www.cricbuzz.com/",async ({page}) => {
 await page.goto("https://www.cricbuzz.com/");
 await page.locator("//a[.='Live Scores']").click();  
})