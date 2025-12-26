import {test,expect} from "@playwright/test"
import LoginPage from "../../PageObjectModel/ERP(Supply_Management_System)/LoginPage.page"
import HomePage from "../../PageObjectModel/ERP(Supply_Management_System)/HomePage.page"
import Add_DistributorPage from "../../PageObjectModel/ERP(Supply_Management_System)/Add _DistributorPage.page"
import Add_ProductPage from "../../PageObjectModel/ERP(Supply_Management_System)/Add_ProductPage.page"
import data from "../../testData/ERP.json"
import Add_RetailersPage from "../../PageObjectModel/ERP(Supply_Management_System)/Add_RetailersPage.page"
import Add_ManufacturerPage from "../../PageObjectModel/ERP(Supply_Management_System)/Add_ManufacturerPage.page"
import ChangePasswordPage from "../../PageObjectModel/ERP(Supply_Management_System)/ChangePassword.page"
import Manage_UnitsPage from "../../PageObjectModel/ERP(Supply_Management_System)/Manage_UnitsPage"
import AddunitPage from "../../PageObjectModel/ERP(Supply_Management_System)/AddunitPage"
import AddCategoryPage from "../../PageObjectModel/ERP(Supply_Management_System)/AddCategoryPage.page"
import ManageCategoryPage from "../../PageObjectModel/ERP(Supply_Management_System)/ManageCategoryPage.page"
import Baseclass from "../../PageObjectModel/ERP(Supply_Management_System)/Baseclass.js"
test.beforeEach("Adminlogin",async({page})=>{
 let loginPage  = new LoginPage(page);
await loginPage.Login(data.url,data.username,data.password,data.loginType)
await expect(page).toHaveTitle("Admin: Home ");
})
test.afterEach("logout",async ({page}) => {
     let homePage= new HomePage(page)
await homePage.logout();   })
test("Add Product",async ({page}) => {
 let homePage= new HomePage(page)
let addProductPage=new Add_ProductPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Added Successfully");
await homePage.Add_Products.click();
await addProductPage.addProduct(data.productName,data.productPrice,data.productunit,data.product_category,data.description); 
})
test("Add_ManufacturerPage",async ({page}) => {
 let homePage= new HomePage(page)
let manufacturerPage=new Add_ManufacturerPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Added Successfully");
    await homePage.Add_Manufacturer.click();
    await manufacturerPage.AddManufacturer(data.manufacturer_Name,data.producmanufacturer_Email,data.manufacturer_Phone,data.manufacturerUsername,data.manufacturerPassword);
})
test("Add_RetailersPage",async ({page}) => {
 let homePage= new HomePage(page)
let add_RetailersPage= new Add_RetailersPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Added Successfully");
    await homePage.Add_Retailers.click();
    await add_RetailersPage.add_Retailer(data.retailer_username,data.retailer_password,data.retailer_Area,data.phone,data.email,data.address)
})
test("Add Distribution",async ({page}) => {
 let homePage= new HomePage(page)
let add_DistributorPage=new Add_DistributorPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Added Successfully");
    await homePage.Add_Distributor.click();
    await add_DistributorPage.add_Distributor(data.distributor_Name,data.distributor_Email,data.distributor_Phone,data.distributor_address) 
})
test("changePassword",async ({page}) => {
 let homePage= new HomePage(page)
let changePasswordPage =new ChangePasswordPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Password Updated Successfully");
    await homePage.Change_Password.click();
    await changePasswordPage.changePassword(data.oldPassword,data.newPassword,data.confirmPassword)
})
test("Addunit",async ({page}) => {
 let homePage= new HomePage(page)
let manage_UnitsPage =new Manage_UnitsPage(page)
let addunitPage=new AddunitPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Unit Added Successfully");
    await homePage.Manage_Unit.click();
    await manage_UnitsPage.Add_UnitBTN.click();
    await addunitPage.AddUnit(data.unitName,data.udetails)
})
test("deleteUnit",async ({page}) => {
 let homePage= new HomePage(page)
let manage_UnitsPage =new Manage_UnitsPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Unit Deleted Successfully");
    await homePage.Manage_Unit.click();
    await manage_UnitsPage.selectAllCheckbox.last().check()
    await manage_UnitsPage.deleteBTN.click()
})
test("Add Category",async ({page}) => {
 let homePage= new HomePage(page)
 let manageCategoryPage= new ManageCategoryPage(page)
let addCategoryPage= new AddCategoryPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Added Successfully");
    await homePage.Manage_Category.click();
    await manageCategoryPage.Add_CategoryBTN.click();
    await addCategoryPage.addCategory(data.categoryName,data.cdetails)
})
test("deleteCategory",async ({page}) => {
 let homePage= new HomePage(page)
let manageCategoryPage= new ManageCategoryPage(page)
let baseclass=new Baseclass(page);
baseclass.handleAlert("Deleted Successfully");
     await homePage.Manage_Category.click();
    await manageCategoryPage.selectAllCheckbox.last().check()
    await manageCategoryPage.deleteBTN.click()
})