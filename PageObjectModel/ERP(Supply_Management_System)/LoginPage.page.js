class LoginPage {
    constructor(page){
        this.page=page;
        this.usernameTF=page.locator('//input[@id="login:username"]')
        this.passwordTF=page.locator('//input[@id="login:password"]')
        this.loginTypeDropdown=page.locator('//select[@id="login:type"]')
        this.loginBTN=page.locator('//input[@class="submit_button"]')

    }
    async Login(url,username,password,logintype) {
        await this.page.goto(url)
        await this.usernameTF.fill(username)
        await this.passwordTF.fill(password)
        await this.loginTypeDropdown.selectOption({label:logintype})
        await this.loginBTN.click();
    }
}
export default LoginPage