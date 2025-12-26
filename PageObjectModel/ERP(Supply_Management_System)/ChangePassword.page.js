class ChangePasswordPage {
    constructor(page){
        this.editProfileWelcomeMsg=page.locator('//section//h1')
        this.oldPasswordTF=page.locator('//input[@id="oldPassword"]')
        this.newPasswordTF=page.locator('//input[@id="newPassword"]')
        this.confirmPasswordTF=page.locator('//input[@id="confirmPassword"]')
        this.ChangePasswordBTN=page.locator('//input[@value="Change Password"]')
    }
     async changePassword(oldPassword,newPassword,confirmPassword) {
        await this.oldPasswordTF.fill(oldPassword)
        await this.newPasswordTF.fill(newPassword)
        await this.confirmPasswordTF.fill(confirmPassword)
        await this.ChangePasswordBTN.click();
    }
}
export default ChangePasswordPage 
