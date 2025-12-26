
export default class LeadsPage{
    constructor (page){
        this.createLeadicon=page.locator('//img[@alt="Create Lead..."]')
        this.firstnameTF=page.locator('//input[@name="firstname"]');
        this.lastnameTF=page.locator('//input[@name="lastname"]')
        this.companyTF=page.locator('//input[@name="company"]')
        this.leadstatusDropdown=page.locator('//select[@name="leadstatus"]')
        this.userRadioBTN=page.locator('//input[@value="U"]')
        this.saveBTN=page.locator('(//input[@title="Save [Alt+S]"])[2]')
        this.verifyMessage=page.locator('//span[@class="dvHeaderText"]')
    }
}