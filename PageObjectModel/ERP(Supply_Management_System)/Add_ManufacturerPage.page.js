class Add_ManufacturerPage {
    constructor(page){
        this.page=page;
        this.addmanufacturerWelcomeMsg=page.locator('//section//h1');
        this.manufacturer_NameTF=page.locator('//input[@id="manufacturer:name"]')
        this.manufacturer_EmailTF=page.locator('//input[@id="manufacturer:email"]')
        this.manufacturer_PhoneTF=page.locator('//input[@id="manufacturer:phone"]')
        this.manufacturerUsernameTF=page.locator('//input[@id="manufacturer:username"]')
        this.manufacturerPasswordTF=page.locator('//input[@id="manufacturer:password"]')
        this.AddManufacturerBTN=page.locator('//input[@value="Add Manufacturer"]')

    }
     async AddManufacturer(manufacturer_Name,producmanufacturer_Email,manufacturer_Phone,manufacturerUsername,manufacturerPassword) {
      await this.manufacturer_NameTF.fill(manufacturer_Name)
        await this.manufacturer_EmailTF.fill(producmanufacturer_Email)
        await this.manufacturer_PhoneTF.fill(manufacturer_Phone)
        await this.manufacturerUsernameTF.fill(manufacturerUsername)
        await this.manufacturerPasswordTF.fill(manufacturerPassword)
        await this.AddManufacturerBTN.click();
    }
}
export default Add_ManufacturerPage