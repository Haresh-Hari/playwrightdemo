export default class LoginPage{
    constructor(page){
        this.page=page
        this.usernameTF=page.locator('//input[@id="username"]');
        this.passwordTF=page.locator('//input[@id="password"]');
        this.loginBTN=page.locator("//button[.='Login']");
    }
    async login(url,username,password){
   await this.page.goto(url);
   await this.usernameTF.fill(username);
   await this.passwordTF.fill(password);
   await this.loginBTN.click();
    }
}