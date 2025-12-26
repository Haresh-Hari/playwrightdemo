class Add_RetailersPage {
    constructor(page){
        this.addProductwelcomeMsg=page.locator('//section//h1')
        this.retailer_usernameTF=page.locator('//input[@id="retailer:username"]')
        this.retailer_passwordTF=page.locator('//input[@id="retailer:password"]')
        this.retailer_AreaCodeDropdown=page.locator("//select[@id='retailer:areaCode']")
        this.phoneTF=page.locator("//input[@id='retailer:phone']")
        this.emailTF=page.locator('//input[@id="retailer:email"]')
        this.addressTF=page.locator('//textarea[@id="retailer:address"]')
        this.AddRetailerBTN=page.locator('//input[@value="Add Retailer"]')

    }
   async add_Retailer(retailer_username,retailer_password,retailer_Area,phone,email,address) {
        await this.retailer_usernameTF.fill(retailer_username)
        await this.retailer_passwordTF.fill(retailer_password)
        await this.retailer_AreaCodeDropdown.selectOption({label:retailer_Area})
        await this.phoneTF.fill(phone)
        await this.emailTF.fill(email);
        await this.addressTF.fill(address)
        await this.AddRetailerBTN.click();
    }
}
export default Add_RetailersPage