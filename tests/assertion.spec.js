import {test,expect} from "@playwright/test"
test("Assertion",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    let input =await page.locator(' //input[@id="name"]');
    await expect(input).toBeVisible()
    await expect(input).toBeAttached()
    //await expect(input).toBeDisabled()
    await expect(input).toBeEditable()
    await expect(input).toBeEmpty()
    await expect(input).toBeEnabled()
    let l=await page .locator("//li").all();
    await expect(page .locator("//li")).toHaveCount(30)
   // await expect(input).toHaveCSS()
    await expect(input).toHaveRole("textbox")
    await expect(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1")
    await page.screenshot({path :"screenshot/s1.png"})
    await expect(page).toHaveTitle("DemoApps | Qspiders | Text Box")
    await expect(page).toHaveScreenshot();
//     const locator = page.locator('.title');
// await expect(locator).toHaveText(/Welcome, Test User/);
// await expect(locator).toHaveText(/Welcome, .*/);
// const locator = page.locator("//button[.='Register']");
//await locator.screenshot({path :"screenshot/image.png"})
// await expect(locator).toHaveScreenshot({ name: "image.png" });
// const registerBtn = page.getByRole("button", { name: "Register" });
// await expect(registerBtn).toHaveScreenshot({ name: "image.png" });

const value = { prop: 1 ,exe : 2,exe1 :3};
expect(value).toBe(value);
expect(value).not.toBe({});
expect(value.prop).toBe(1);
expect(value).toStrictEqual({ prop: 1,exe : 2,exe1 :3 });
expect(0.1 + 0.2).not.toBe(0.3);
expect(0.1 + 0.2).toBeCloseTo(0.3, 5);
const value1 = null;
expect(value1).toBeDefined();
expect(value1).toBeFalsy();
expect(value1).toBeNull();
expect(value).toBeTruthy();
const val = 'Hello, World';
expect(val).toContain('World');
expect(val).toContain(',');
const v = [
  { example: 1 },
  { another: 2 },
  { more: 3 },
];
expect(v).toContainEqual({ another: 2 });
expect(new Set(v)).toContainEqual({ another: 2 });
await page.pause();
})