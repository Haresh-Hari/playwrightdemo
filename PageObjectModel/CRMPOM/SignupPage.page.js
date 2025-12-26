export default class SignupPage {
  constructor(page) {
    this.nameTF = page.locator('//input[@name="name"]');
    this.emailTF = page.locator('//input[@name="email"]');
    this.passwordTF = page.locator('//input[@name="password"]');
    this.rePasswordTF = page.locator('//input[@name="cpassword"]');
    this.contactTF = page.locator('//input[@name="phone"]');
    this.maleRadio = page.locator('//input[@value="m"]');
    this.femaleRadio = page.locator('//input[@value="f"]');
    this.registerButton = page.locator('//input[@type="submit"]');
  }

}