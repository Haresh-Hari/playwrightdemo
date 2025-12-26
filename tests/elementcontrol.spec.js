import {test} from "@playwright/test"
test("element controls",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
     await page.getByLabel("name").fill("hari");
    await page.getByPlaceholder("Enter Your Email").fill("hh@gmail.com")
    await page.getByRole("textbox",{name:'password'}).fill("1233")
    await page.locator("//button[.='Register']").click();
    let ir= await page.locator("//button[.='Register']").innerText();
console.log(ir);
let tc= await page.locator("//button[.='Register']").textContent();
console.log(tc);
let atc= await page.locator("//button").allTextContents;
console.log(atc);


   let a= await page.locator('//li[@class="no-use relative hover:bg-orange-50"]').all()
  // console.log(a);
   for(let c of a){
    console.log(c);
    
   // await c.click();
   }
let l = page.locator("//input[@id='name']");
console.log(l);
 console.log(await l.isVisible()+" visible");
 console.log(await l.isEnabled()+" enabled");
console.log(await l.isDisabled()+" disabled");
console.log(await l.isEditable()+" editable");  
//console.log(await l.isChecked()+" ischecked"); 
})