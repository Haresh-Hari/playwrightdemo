class HomePage {
    constructor(page){
      this.page=page
        this.Header=page.locator('//header/h1')
        this.HomeLink=page.locator("//a[.='Home']")
        this.Retailers=page.locator("//a[.='Retailers']");
        this.Manufacturers=page.locator("//a[.='Manufacturers']")
        this.Distributors=page.locator("//a[.='Distributors']")
        this.Products=page.locator("//a[.='Products']")
        this.Orders=page.locator("//a[.='Orders']")
        this.Invoice=page.locator("//a[.='Invoice']")

        this.Add_Products=page.locator("//a[.='Add Products']")
        this.Add_Retailers=page.locator('//a[.="Add Retailers"]')
        this.Add_Distributor=page.locator("//a[.='Add Distributor']");
        this.Add_Manufacturer=page.locator("//a[.='Add Manufacturer']")
        this.Manage_Unit=page.locator("//a[.='Manage Unit']")
        this.Manage_Category=page.locator("//a[.='Manage Category']")
        this.Manage_Area=page.locator("//a[.='Manage Area']")
        this.Change_Password=page.locator("//a[.='Change Password']")
        this.Logout=page.locator('//input[@value="Log out"]')
        this.footer=page.locator('//footer')
        this.welcomeAdminMessage=page.locator('//section//h1')
    }
    async getTitle() {
  return await this.page.title();
}
async logout(){
  await this.Logout.click();
}

}
export default HomePage