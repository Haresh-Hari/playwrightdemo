import {test} from "@playwright/test"
test("print links ",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("//section[.='Check Box']").click();
    await page.locator('//input[@type="checkbox"]').first().waitFor();
   let checkboxs= await page.locator('//input[@type="checkbox"]').all();  
for(let checkbox of checkboxs){
    await checkbox.click();
}

//   await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0");
// await page.getByRole('radio', { name: 'attended' }).check();

//   await page.pause();
})