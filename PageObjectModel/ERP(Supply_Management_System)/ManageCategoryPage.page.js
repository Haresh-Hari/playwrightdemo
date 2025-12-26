class ManageCategoryPage {
    constructor(page){
        this.adddistributorrWelcomeMsg=page.locator('//section//h1')
        this.selectAllCheckbox=page.locator('//input[@type="checkbox"]')
        this.deleteBTN=page.locator('//input[@value="Delete"]')
        this.Add_CategoryBTN=page.locator('//input[@value="+ Add Category"]')
    
    }
}
export default ManageCategoryPage 
