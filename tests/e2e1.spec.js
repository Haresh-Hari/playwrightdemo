import{test,expect} from "@playwright/test"
import LandingPage from "../PageObjectModel/CRMPOM/LandingPage.page.js"
import SignupPage from "../PageObjectModel/CRMPOM/SignupPage.page.js"
import SigninPage from "../PageObjectModel/CRMPOM/SigninPage.page.js"
import HomePage from "../PageObjectModel/CRMPOM/HomePage.page.js"
import CreateTicketPage from "../PageObjectModel/CRMPOM/CreateTicketPage.page.js"
import data from "../testData/e2e1.json"
test("e2e1",async({page})=>{
    let landingPage = new LandingPage(page);
let signupPage = new SignupPage(page);
let signinPage = new SigninPage(page);
let homePage = new HomePage(page);
let createTicketPage = new CreateTicketPage(page);
let time=new Date().getTime();
    let url=data.url;
     let name=data.name;
  // let email=data.email;
  let email=`${time}${data.email}`;
  let password= data.password;
  let repassword=data.repassword;
  let Contact=data.Contact;
  let Subject=data.Subject;
  let Description=data.Description;
    await page.goto(url);
    page.on("dialog",async (dialog) => {
        if(dialog.type()=='alert'){
       console.log( await dialog.message())
       dialog.accept();
    }
    })
    await landingPage.userSignUpButton.click();
    await signupPage.nameTF.fill(name);
    await signupPage.emailTF.fill(email);
    await signupPage.passwordTF.fill(password);
    await signupPage.rePasswordTF.fill(repassword);
    await signupPage.contactTF.fill(Contact);
    await signupPage.maleRadio.click()
    await signupPage.registerButton.click()
    await signinPage.emailTF.fill(email)
    await signinPage.passwordTF.fill(password)
    await signinPage.loginbutton.click()
    await homePage.createticket.click();
    await createTicketPage.subjectTF.fill(Subject)
    await createTicketPage.tasktypeDropdown.selectOption({value:"ot1"})
    await createTicketPage.priorityDropdown.selectOption({value:"important"})
    await createTicketPage.descriptionTF.fill(Description)
    await createTicketPage.sendButton.click();
    await homePage.viewticket.click();
    await page.screenshot({path:`screenshot/e2e${time}.png`});


})