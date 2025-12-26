class AddCategoryPage{
    constructor(page){
        this.page=page;
        this.categoryNameTF=page.locator('//input[@id="categoryName"]');
        this.detailsTF=page.locator('//textarea[@id="categoryDetails"]')
        this.addCategoryBTN=page.locator('//input[@value="Add Category"]')
    }
    async addCategory(categoryName,details){
        await this.categoryNameTF.fill(categoryName);
        await this.detailsTF.fill(details)
        await this.addCategoryBTN.click();
    }
}
export default AddCategoryPage