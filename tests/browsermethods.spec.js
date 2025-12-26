import {test} from "@playwright/test"
test("browser methods",async({page})=>{
    await page.goto("https://google.com");
    await page.setViewportSize({width:1000,height:500})
    const size= await page.viewportSize();
    console.log(size);
    const title= await page.title();
    console.log(title);
    const url= await page.url();
    console.log(url);
    let time=new Date().getTime();
    await page.screenshot({path:`screenshot/example${time}.png`});
    console.log(time);
})

test.only("browser", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    console.log("Before navigation cookies:", await context.cookies());
    await page.goto("https://google.com");
    console.log("After navigation cookies:", await context.cookies());
    
});
await page.getByTestId('username').click();
