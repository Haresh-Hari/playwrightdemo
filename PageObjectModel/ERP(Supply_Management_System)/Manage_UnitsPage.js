class Manage_UnitsPage {
    constructor(page){
        this.adddistributorrWelcomeMsg=page.locator('//section//h1')
        this.selectAllCheckbox=page.locator('//input[@type="checkbox"]')
        this.deleteBTN=page.locator('//input[@value="Delete"]')
        this.Add_UnitBTN=page.locator('//input[@value="+ Add Unit"]')
    
    }
}
export default Manage_UnitsPage 
