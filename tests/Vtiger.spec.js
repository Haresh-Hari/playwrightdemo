import {test,expect} from "@playwright/test"
import HomePage from "../PageObjectModel/VtigerPOM/HomePage.page"
import LoginPage from "../PageObjectModel/VtigerPOM/LoginPage.page"
import LeadsPage from "../PageObjectModel/VtigerPOM/LeadsPage.page"
import data from "../testData/Vtigerdata.json"
test("vtiger",async ({page}) => {
    let homePage=new HomePage(page)
    let loginPage=new LoginPage(page)
    let leadspage=new LeadsPage(page)
    let url=data.url;
    let un=data.un;
    let pwd=data.pwd;
    let firstname=data.firstname;
    let lastname=data.lastname;
    let company=data.company;
    let dropdownvalue=data.value
    await page.goto (url)
    page.on("dialog",async (dialog) => {
        if(dialog.type()=='alert'){
       console.log( await dialog.message())
       dialog.accept();
    }
    })
    await loginPage.usernameTF.fill(un);
    await loginPage.passwordTF.fill(pwd);
    await loginPage.loginBTN.click();
    await homePage.leadslink.click();
    await leadspage.createLeadicon.click();
    await leadspage.firstnameTF.fill(firstname)
    await leadspage.lastnameTF.fill(lastname);
    await leadspage.companyTF.fill(company);
    await leadspage.leadstatusDropdown.selectOption({value:dropdownvalue});
    await leadspage.userRadioBTN.click();
    await leadspage.saveBTN.click();
    await expect(leadspage.verifyMessage).toContainText(lastname);
})