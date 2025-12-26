export class HomePage{
    constructor(page){
        this.page=page;
        this.homepagelink=page.locator('//a[.=" Home"]')
        this.bloodDonationslink=page.locator("//a[.=' Blood Donations']")
        this.requestslink=page.locator("//a[.=' Requests']")
        this.HandedOverlink=page.locator("//a[.=' Handed Over']")
        this.userlink=page.locator("//a[.=' Users']")
        this.Administrator=page.locator("//a[.='Administrator ']")
        this.ManageAccount=page.locator("//a[.=' Manage Account']")
       this.logout= page.locator("//a[.=' Logout']")
    }
    async logout(){
await this.logout.click();

    }
}