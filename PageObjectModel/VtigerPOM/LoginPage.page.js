class LoginPage{
    constructor(page)
    {
        this.usernameTF=page.locator('//input[@name="user_name"]')
        this.passwordTF=page.locator('//input[@name="user_password"]');
        this.loginBTN=page.locator('//input[@id="submitButton"]')
    }
}export default LoginPage