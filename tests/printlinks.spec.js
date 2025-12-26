import {test} from "@playwright/test"
test("print links ",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/link?sublist=0");
    await page.locator("//section[.='Link']").click();
     let links=await page.locator("//a").all();
     console.log(links);
     
    for(let l of links){
        console.log(await l.innerText());
    }
   // console.log(await links.allTextContents());
    
})