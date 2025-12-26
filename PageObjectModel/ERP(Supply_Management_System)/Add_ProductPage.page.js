



class Add_ProductPage {
    constructor(page){
        this.page=page;
        this.addProductwelcomeMsg=page.locator('//section//h1')
        this.productNameTF=page.locator('//input[@id="product:name"]')
        this.product_price=page.locator('//input[@id="product:price"]')
        this.product_unit=page.locator('//select[@id="product:unit"]')
        this.product_category=page.locator('//select[@id="product:category"]')
        this.EnableradioBTN=page.locator("//input[@name='rdbStock' and @value='1']")
        this.DisableradioBTN=page.locator("//input[@name='rdbStock' and @value='2']")
        this.descriptionTF=page.locator('//textarea[@id="product:description"]')
        this.Add_ProductBTN=page.locator('//input[@value="Add Product"]')

    }
    async addProduct(productName,productPrice,productunit,product_category,description) {
        await this.productNameTF.fill(productName)
        await this.product_price.fill(productPrice)
        await this.product_unit.selectOption({value:productunit})
        await this.product_category.selectOption({value:product_category})
        await this.EnableradioBTN.click();
        await this.descriptionTF.fill(description)
        await this.Add_ProductBTN.click();
    }
    
}
export default Add_ProductPage