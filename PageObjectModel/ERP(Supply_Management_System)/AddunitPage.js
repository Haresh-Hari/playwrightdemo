class AddunitPage{
    constructor(page){
        this.page=page;
        this.unitNameTF=page.locator('//input[@id="unitName"]')
        this.detailsTF=page.locator('//textarea[@id="unitDetails"]')
        this.addunitBTN=page.locator('//input[@value="Add Unit"]')
    }
    async AddUnit(unitName,details){
        await this.unitNameTF.fill(unitName);
        await this.detailsTF.fill(details)
        await this.addunitBTN.click();
    }
}
export default AddunitPage