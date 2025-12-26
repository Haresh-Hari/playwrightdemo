class Add_DistributorPage {
    constructor(page){
        this.page=page;
        this.adddistributorrWelcomeMsg=page.locator('//section//h1')
        this.distributor_NameTF=page.locator('//input[@id="distributor:name"]')
        this.distributor_EmailTF=page.locator('//input[@id="distributor:email"]')
        this.distributor_PhoneTF=page.locator('//input[@id="distributor:phone"]')
        this.distributor_addressTF=page.locator('//textarea[@id="distributor:address"]')
        this.AddDistributorBTN=page.locator('//input[@value="Add Distributor"]')
    }
       async add_Distributor(distributor_Name,distributor_Email,distributor_Phone,distributor_address) {
        await this.distributor_NameTF.fill(distributor_Name)
        await this.distributor_EmailTF.fill(distributor_Email)
        await this.distributor_PhoneTF.fill(distributor_Phone)
        await this.distributor_addressTF.fill(distributor_address);
        await this.AddDistributorBTN.click();
    }
}
export default Add_DistributorPage