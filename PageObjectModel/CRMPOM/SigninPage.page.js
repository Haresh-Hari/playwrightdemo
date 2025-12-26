export default class SigninPage {
  constructor(page) {
     this.emailTF = page.locator('//input[@name="email"]');
    this.passwordTF = page.locator('//input[@name="password"]');
     this.loginbutton = page.locator('//button[@type="submit"]');
  }}